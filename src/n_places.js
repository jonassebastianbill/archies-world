
// ================= hand-built places from Jonas's photos =================
// the white villa on Skarpövägen (grey standing-seam roof, granite plinth, red-brown windows, deck),
// the red house's white fence with two car gates, and the Rindö smedja ferry landing
function seamTex(){const c=document.createElement('canvas');c.width=64;c.height=8;const x=c.getContext('2d');x.fillStyle='#8a8f93';x.fillRect(0,0,64,8);x.fillStyle='#6c7175';x.fillRect(0,0,5,8);x.fillStyle='#a2a7ab';x.fillRect(5,0,2,8);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t}
function graniteTex(){const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');x.fillStyle='#4e5052';x.fillRect(0,0,128,64);const r=mulberry32(5);
  for(let row=0;row<4;row++){let px=-(row%2)*14;while(px<128){const w=20+r()*18;const g=70+r()*35|0;x.fillStyle=`rgb(${g},${g+2},${g+4})`;x.fillRect(px+1,row*16+1,w-2,14);for(let k=0;k<12;k++){const q=g+(r()-0.5)*40|0;x.fillStyle=`rgb(${q},${q},${q+3})`;x.fillRect(px+r()*w,row*16+r()*14,2,2)}px+=w}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t}
function panelTex(col){const c=document.createElement('canvas');c.width=64;c.height=64;const x=c.getContext('2d');x.fillStyle=col;x.fillRect(0,0,64,64);x.fillStyle='rgba(0,0,0,0.07)';for(let i=0;i<64;i+=8)x.fillRect(i,0,1,64);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t}
function texBox(w,h,d,m,x,y,z,ru,rv){const g=new THREE.BoxGeometry(w,h,d);const uv=g.attributes.uv;const nrm=g.attributes.normal;
  // scale uvs to metres so textures keep a real size on every face
  for(let i=0;i<uv.count;i++){const nx=Math.abs(nrm.getX(i)),ny=Math.abs(nrm.getY(i));const U=nx>0.5?d:w,V=ny>0.5?d:h;uv.setXY(i,uv.getX(i)*U/ru,uv.getY(i)*V/rv)}
  const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;return o}
function gableTri(w,h,m){const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.lineTo(-w/2,0);const g=new THREE.ShapeGeometry(s);const o=new THREE.Mesh(g,m);o.castShadow=true;o.receiveShadow=true;return o}
// a gable roof over a w (x) by d (z) block, ridge along z when alongZ, with metal seams running down the slopes
function metalRoof(w,d,h,alongZ,ov,m){const g=new THREE.Group();const half=(alongZ?w:d)/2+ov,len=(alongZ?d:w)+ov*2;const sl=Math.hypot(half,h);const ang=Math.atan2(h,half);
  for(const sd of [-1,1]){const geo=new THREE.BoxGeometry(alongZ?sl:len,0.07,alongZ?len:sl);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*len/0.55);
    if(alongZ){for(let i=0;i<uv.count;i++){const a=uv.getX(i),b=uv.getY(i);uv.setXY(i,b*len/0.55,a)}}
    const o=new THREE.Mesh(geo,m);o.castShadow=true;o.receiveShadow=true;
    if(alongZ){o.rotation.z=-sd*ang;o.position.set(sd*half/2,h/2,0)}else{o.rotation.x=sd*ang;o.position.set(0,h/2,sd*half/2)}g.add(o)}
  const rid=new THREE.Mesh(new THREE.BoxGeometry(alongZ?0.18:len,0.12,alongZ?len:0.18),mat(0x5e6266,{metalness:0.5,roughness:0.5}));rid.position.y=h+0.02;g.add(rid);return g}
function addWin(g,x,y,z,w,h,face,fr,big){// face: 'z' front(+z) 'nz' back 'x' right 'nx' left
  const t=0.12;const grp=new THREE.Group();grp.add(bx(w,h,t,fr,0,0,0));const gl=bx(w-0.16,h-0.16,0.02,M_GLASS,0,0,0.05);grp.add(gl);
  const mull=bx(0.06,h-0.16,0.04,fr,0,0,0.06);grp.add(mull);if(big||h>1.1){grp.add(bx(w-0.16,0.06,0.04,fr,0,h*0.18,0.06))}
  grp.add(bx(w+0.12,0.06,0.18,mat(0xf2efe6),0,-h/2-0.03,0.06));
  if(face==='z')grp.position.set(x,y,z+0.04);else if(face==='nz'){grp.position.set(x,y,z-0.04);grp.rotation.y=Math.PI}else if(face==='x'){grp.position.set(x+0.04,y,z);grp.rotation.y=Math.PI/2}else{grp.position.set(x-0.04,y,z);grp.rotation.y=-Math.PI/2}
  g.add(grp)}
function makeVilla(){const g=new THREE.Group();const cream=new THREE.MeshStandardMaterial({map:panelTex('#ece6d6'),roughness:0.8});const wh=mat(0xf6f4ee,{roughness:0.6});
  const st=seamTex();const roofM=new THREE.MeshStandardMaterial({map:st,color:0x6a7380,metalness:0.4,roughness:0.5});
  const gran=new THREE.MeshStandardMaterial({map:graniteTex(),roughness:0.95});const fr=mat(0x7a2e22,{roughness:0.55});const dark=mat(0x24262a,{roughness:0.85});
  const P0=1.5;// plinth height
  // block A: two storeys, gable to the front
  const Ax=-3.6,Aw=7.4,Ad=10,AH=5.3;
  g.add(texBox(Aw,P0+2.2,Ad,gran,Ax,P0/2-1.1,0,1.4,0.7));
  { const w=texBox(Aw,AH,Ad,cream,Ax,P0+AH/2,0,1,1);g.add(w)}
  for(const z of [Ad/2+0.01,-Ad/2-0.01]){const tri=gableTri(Aw,3.9,cream);tri.position.set(Ax,P0+AH,z);if(z<0)tri.rotation.y=Math.PI;g.add(tri)}
  const rA=metalRoof(Aw,Ad,3.9,true,0.45,roofM);rA.position.set(Ax,P0+AH,0);g.add(rA);
  g.add(bx(Aw+0.1,0.12,Ad+0.1,wh,Ax,P0+2.65,0));// floor band
  g.add(bx(Aw+0.12,0.16,0.14,wh,Ax,P0+AH-0.05,Ad/2+0.03));
  for(const sx of [-1,1])for(const sz of [-1,1])g.add(bx(0.16,AH,0.16,wh,Ax+sx*Aw/2,P0+AH/2,sz*Ad/2));
  // front windows of A: basement, ground, upper, gable
  for(const dx of [-1.6,1.6]){addWin(g,Ax+dx,0.75,Ad/2+0.02,1.0,0.7,'z',fr);addWin(g,Ax+dx,P0+1.35,Ad/2,1.25,1.5,'z',fr,1);addWin(g,Ax+dx,P0+3.9,Ad/2,1.25,1.45,'z',fr,1)}
  addWin(g,Ax,P0+AH+1.3,Ad/2+0.02,1.5,1.2,'z',fr);
  for(const dz of [-3,0,3]){addWin(g,Ax-Aw/2,P0+1.35,dz,1.2,1.5,'nx',fr,1);addWin(g,Ax-Aw/2,P0+3.9,dz,1.2,1.4,'nx',fr,1)}
  for(const dx of [-1.6,1.6])addWin(g,Ax+dx,P0+1.35,-Ad/2,1.2,1.5,'nz',fr,1);
  g.add(bx(0.75,1.6,0.75,dark,Ax,P0+AH+3.3,-2.5));g.add(bx(0.85,0.12,0.85,dark,Ax,P0+AH+4.15,-2.5));
  // block B: one and a half storeys, eaves to the front, with a cross gable over the deck
  const Bx=3.35,Bw=6.5,Bd=7.5,Bz=-0.9,BH=4.0;
  g.add(texBox(Bw,P0+2.2,Bd,dark,Bx,P0/2-1.1,Bz,1,1));
  g.add(texBox(Bw,BH,Bd,cream,Bx,P0+BH/2,Bz,1,1));
  for(const x of [Bx+Bw/2+0.01]){const tri=gableTri(Bd,3.0,cream);tri.position.set(x,P0+BH,Bz);tri.rotation.y=Math.PI/2;g.add(tri)}
  const rB=metalRoof(Bw,Bd,3.0,false,0.45,roofM);rB.position.set(Bx,P0+BH,Bz);g.add(rB);
  for(const sx of [1])for(const sz of [-1,1])g.add(bx(0.16,BH,0.16,wh,Bx+sx*Bw/2,P0+BH/2,Bz+sz*Bd/2));
  // cross gable: a small front-facing gable on block B
  const cgW=3.8,cgD=3.6,cgZ=Bz+Bd/2-cgD/2+0.2;g.add(texBox(cgW,1.6,cgD,cream,Bx,P0+BH+0.8,cgZ,1,1));
  const tri2=gableTri(cgW,2.0,cream);tri2.position.set(Bx,P0+BH+1.6,cgZ+cgD/2+0.01);g.add(tri2);
  const rC=metalRoof(cgW,cgD,2.0,true,0.35,roofM);rC.position.set(Bx,P0+BH+1.6,cgZ+0.1);g.add(rC);
  for(const dx of [-0.75,0.75])addWin(g,Bx+dx,P0+BH+1.0,cgZ+cgD/2+0.02,1.05,1.2,'z',fr);
  // ground floor of B behind the deck: tall windows and a door
  for(const dx of [-2.2,-0.6,1.0])addWin(g,Bx+dx,P0+1.25,Bz+Bd/2,1.2,1.9,'z',fr,1);
  g.add(bx(0.95,2.1,0.1,wh,Bx+2.4,P0+1.05,Bz+Bd/2+0.03));
  for(const dz of [-2,1.5])addWin(g,Bx+Bw/2,P0+1.35,Bz+dz,1.2,1.5,'x',fr,1);
  // deck: dark base, light boards, white railing and stairs down to the right
  const Dz0=Bz+Bd/2,Dd=3.4,Dx0=0,Dx1=Bx+Bw/2+1.6;const Dw=Dx1-Dx0,Dcx=(Dx0+Dx1)/2,Dcz=Dz0+Dd/2;
  g.add(texBox(Dw,P0+2.2,Dd,dark,Dcx,P0/2-1.1,Dcz,1,1));
  const boards=new THREE.Mesh(new THREE.BoxGeometry(Dw+0.1,0.08,Dd+0.1),mat(0xb8b2a6,{roughness:0.9}));boards.position.set(Dcx,P0+0.04,Dcz);boards.receiveShadow=true;g.add(boards);
  const rail=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),a=Math.atan2(z1-z0,x1-x0);const rg=new THREE.Group();rg.add(bx(L,0.08,0.1,wh,L/2,1.0,0));rg.add(bx(L,0.06,0.06,wh,L/2,0.15,0));for(let s=0;s<=L+0.01;s+=0.14){rg.add(bx(0.045,0.85,0.045,wh,s,0.55,0))}rg.position.set(x0,P0,z0);rg.rotation.y=-a;g.add(rg)};
  rail(Dx0,Dz0+Dd,Dx1-1.3,Dz0+Dd);rail(Dx0,Dz0,Dx0,Dz0+Dd);rail(Dx1,Dz0,Dx1,Dz0+Dd-1.4);
  // stairs from the front right corner of the deck
  for(let i=0;i<6;i++){g.add(bx(1.3,0.18,0.32,mat(0xb8b2a6,{roughness:0.9}),Dx1-0.65,P0-0.12-i*0.25,Dz0+Dd+0.16+i*0.3))}
  g.add(bx(0.06,1.0,1.9,wh,Dx1-1.32,P0-0.25,Dz0+Dd+0.9));g.add(bx(0.06,1.0,1.9,wh,Dx1+0.02,P0-0.25,Dz0+Dd+0.9));
  // flagpole on the lawn
  const fp=cyl(0.05,0.07,9,wh,Dx1+3.5,4.5,Dz0+Dd+4,8);g.add(fp);g.add(sph(0.1,mat(0xd8b040,{metalness:0.7,roughness:0.3}),Dx1+3.5,9.05,Dz0+Dd+4));
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}

// white picket fence along a polyline of world points, with gaps for gates
function makePicketFence(pts,gates){const wh=mat(0xf4f2ea,{roughness:0.6});const pick=[];const g=new THREE.Group();
  let s=0;const segs=[];for(let i=0;i+3<pts.length;i+=2){const L=Math.hypot(pts[i+2]-pts[i],pts[i+3]-pts[i+1]);segs.push({x:pts[i],y:pts[i+1],dx:(pts[i+2]-pts[i])/L,dy:(pts[i+3]-pts[i+1])/L,s0:s,L});s+=L}const total=s;
  const at=t=>{for(const q of segs)if(t<=q.s0+q.L+1e-6){const u=t-q.s0;return [q.x+q.dx*u,q.y+q.dy*u,q.dx,q.dy]}const q=segs[segs.length-1];return [q.x+q.dx*q.L,q.y+q.dy*q.L,q.dx,q.dy]};
  const inGate=t=>gates.some(G=>Math.abs(t-G*total)<1.9);
  for(let t=0;t<=total;t+=0.13){if(inGate(t))continue;const [x,y,dx,dy]=at(t);pick.push([x,groundAt(x,y),y,Math.atan2(dy,dx)])}
  const geo=new THREE.BoxGeometry(0.075,1.0,0.025);geo.translate(0,0.5,0);const pos=geo.attributes.position;for(let i=0;i<pos.count;i++){if(pos.getY(i)>0.99)pos.setY(i,pos.getX(i)===0?1.06:1.0)}
  const im=new THREE.InstancedMesh(geo,wh,pick.length);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),sc=new THREE.Vector3(1,1,1),ps=new THREE.Vector3();
  pick.forEach((p,i)=>{q.setFromAxisAngle(new THREE.Vector3(0,1,0),-p[3]);ps.set(p[0],p[1],p[2]);m4.compose(ps,q,sc);im.setMatrixAt(i,m4)});im.castShadow=true;g.add(im);
  // rails between gates
  const cuts=[0,...gates.flatMap(G=>[G*total-1.9,G*total+1.9]),total];for(let k=0;k+1<cuts.length;k+=2){for(let t=cuts[k];t<cuts[k+1]-0.3;t+=2){const t1=Math.min(cuts[k+1],t+2);const [x0,y0]=at(t),[x1,y1]=at(t1);const L=Math.hypot(x1-x0,y1-y0);if(L<0.2)continue;
      for(const hy of [0.3,0.78]){const r=bx(L,0.06,0.04,wh,(x0+x1)/2,(groundAt(x0,y0)+groundAt(x1,y1))/2+hy,(y0+y1)/2);r.rotation.y=-Math.atan2(y1-y0,x1-x0);r.position.z-=0;g.add(r)}}}
  // gate posts and open double gates swung inwards
  for(const G of gates){const t=G*total;for(const sd of [-1,1]){const [x,y,dx,dy]=at(t+sd*1.85);const h=groundAt(x,y);g.add(bx(0.16,1.35,0.16,wh,x,h+0.67,y));g.add(sph(0.1,wh,x,h+1.42,y));
      const leaf=new THREE.Group();for(let u=0.1;u<1.7;u+=0.14)leaf.add(bx(0.07,0.95,0.025,wh,-sd*u,0.5,0));leaf.add(bx(1.7,0.06,0.04,wh,-sd*0.85,0.3,0));leaf.add(bx(1.7,0.06,0.04,wh,-sd*0.85,0.78,0));
      leaf.position.set(x,h,y);leaf.rotation.y=-Math.atan2(dy,dx)+sd*1.25;g.add(leaf)}}
  return g}

function makeBoom(){const g=new THREE.Group();const red=mat(0xd02818,{roughness:0.5}),wht=mat(0xf4f2ee,{roughness:0.5}),gry=mat(0x8a8c8e,{metalness:0.5,roughness:0.5});
  g.add(bx(0.4,1.0,0.4,gry,0,0.5,0));g.add(bx(0.45,0.3,0.45,mat(0xe8c020),0,1.05,0));const arm=new THREE.Group();for(let i=0;i<8;i++)arm.add(bx(0.9,0.1,0.1,i%2?wht:red,0.45+i*0.9,0,0));arm.position.set(0,1.1,0);arm.rotation.z=1.2;g.add(arm);return g}
function makeRoadSign(bg,fg,lines,w,h){const g=new THREE.Group();const p=cyl(0.04,0.04,2.4,mat(0x9a9c9e,{metalness:0.6}),0,1.2,0,8);g.add(p);
  const t=labelTex2(bg,fg,lines,w,h);const s=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.04),[mat(0x9a9c9e),mat(0x9a9c9e),mat(0x9a9c9e),mat(0x9a9c9e),new THREE.MeshStandardMaterial({map:t,roughness:0.5}),mat(0x9a9c9e)]);s.position.y=2.2;g.add(s);return g}
function labelTex2(bg,fg,lines,w,h){const c=document.createElement('canvas');c.width=256;c.height=Math.round(256*h/w);const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.strokeStyle=fg;x.lineWidth=6;x.strokeRect(6,6,c.width-12,c.height-12);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';
  const fs=Math.min(c.height/lines.length*0.6,64);lines.forEach((l,i)=>{x.font=`bold ${i===lines.length-1&&lines.length>1?fs*1.15:fs*0.8}px Arial,sans-serif`;x.fillText(l,128,c.height*(i+0.5)/lines.length,236)});const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}

// Jonas's houses: ochre-yellow with a red tiled gambrel roof (brutet tak), white trim, glazed porch and stairs at one gable end
function tileTex(){const c=document.createElement('canvas');c.width=64;c.height=64;const x=c.getContext('2d');x.fillStyle='#8e3424';x.fillRect(0,0,64,64);for(let r=0;r<4;r++){x.fillStyle='rgba(0,0,0,0.22)';x.fillRect(0,r*16+13,64,3);for(let k=0;k<4;k++){x.fillStyle=`rgba(${120+((r*7+k*13)%40)},40,28,0.5)`;x.fillRect(k*16+(r%2)*8,r*16,15,13)}}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t}
function makeGambrel(L,W,o){const g=new THREE.Group();o=o||{};const yel=new THREE.MeshStandardMaterial({map:panelTex(o.wall||'#d29a3c'),roughness:0.85});const wh=mat(0xf6f4ee,{roughness:0.6});const fr=mat(0xf2f0ea,{roughness:0.5});
  const tile=new THREE.MeshStandardMaterial({map:tileTex(),roughness:0.85});const P0=0.6,H=o.wallH||3.3,h1=2.6,h2=1.5,in1=0.75;
  g.add(bx(L,P0+1.5,W,mat(0x6a6660,{roughness:0.95}),0,P0/2-0.75,0));
  g.add(texBox(L,H,W,yel,0,P0+H/2,0,1,1));
  // gable ends: the gambrel outline
  const prof=new THREE.Shape();const hw=W/2;prof.moveTo(-hw,0);prof.lineTo(hw,0);prof.lineTo(hw-in1,h1);prof.lineTo(0,h1+h2);prof.lineTo(-hw+in1,h1);prof.lineTo(-hw,0);
  for(const sx of [-1,1]){const m=new THREE.Mesh(new THREE.ShapeGeometry(prof),yel);m.position.set(sx*(L/2+0.005),P0+H,0);m.rotation.y=sx*Math.PI/2;g.add(m)}
  // roof planes, slightly overhanging
  const ov=0.35,LL=L+ov*2;const s1=Math.hypot(in1,h1)+0.25,a1=Math.atan2(h1,in1);const s2=Math.hypot(hw-in1,h2)+0.2,a2=Math.atan2(h2,hw-in1);
  for(const sz of [-1,1]){const geo=new THREE.BoxGeometry(LL,0.08,s1);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*LL/0.6,uv.getY(i)*s1/0.6);const p1=new THREE.Mesh(geo,tile);p1.rotation.x=sz*(Math.PI/2-a1)*-1;p1.rotation.x=-sz*(Math.PI/2-(Math.PI/2-a1));
      p1.rotation.x=sz>0?a1:-a1;p1.position.set(0,P0+H+h1/2-0.05,sz*(hw-in1/2+0.08));g.add(p1);
      const geo2=new THREE.BoxGeometry(LL,0.08,s2);const uv2=geo2.attributes.uv;for(let i=0;i<uv2.count;i++)uv2.setXY(i,uv2.getX(i)*LL/0.6,uv2.getY(i)*s2/0.6);const p2=new THREE.Mesh(geo2,tile);p2.rotation.x=sz>0?a2:-a2;p2.position.set(0,P0+H+h1+h2/2,sz*(hw-in1)/2);g.add(p2)}
  // white barge boards along the gable outline and corner boards
  for(const sx of [-1,1]){const x=sx*(L/2+0.06);const seg=(y0,z0,y1,z1)=>{const l=Math.hypot(y1-y0,z1-z0);const b=bx(0.08,0.18,l+0.12,wh,x,P0+H+(y0+y1)/2,(z0+z1)/2);b.rotation.x=-Math.atan2(y1-y0,z1-z0);g.add(b)};
    seg(0,-hw-0.1,h1,-hw+in1);seg(h1,-hw+in1,h1+h2,0);seg(h1+h2,0,h1,hw-in1);seg(h1,hw-in1,0,hw+0.1);
    for(const sz of [-1,1])g.add(bx(0.17,H,0.17,wh,sx*L/2,P0+H/2,sz*W/2))}
  // windows: long sides, gable ends (two floors and the attic)
  const nW=Math.max(2,Math.round(L/3.4));for(let i=0;i<nW;i++){const x=-L/2+L*(i+0.5)/nW;addWin(g,x,P0+1.6,W/2,1.1,1.45,'z',fr,1);addWin(g,x,P0+1.6,-W/2,1.1,1.45,'nz',fr,1);if(i%2===0){g.add(bx(1.4,1.1,1.0,yel,x,P0+H+1.4,W/2-in1-0.2));addWin(g,x,P0+H+1.45,W/2-in1+0.3,1.0,0.8,'z',fr)}}
  for(const sx of [-1,1]){for(const dz of [-W/4.2,W/4.2]){addWin(g,sx*L/2,P0+1.6,dz,1.1,1.45,sx>0?'x':'nx',fr,1);addWin(g,sx*L/2,P0+H+1.1,dz*0.85,1.1,1.4,sx>0?'x':'nx',fr,1)}addWin(g,sx*L/2,P0+H+h1+0.55,0,1.3,0.75,sx>0?'x':'nx',fr)}
  // chimney
  g.add(bx(0.7,1.6,0.7,mat(0x8a3424,{roughness:0.9}),L*0.15,P0+H+h1+h2+0.3,0.4));
  // entrance: white stairs with balusters at the -x gable end, glazed door and a small balcony above
  if(o.porch){const ex=-L/2;g.add(bx(0.12,2.3,1.5,wh,ex-0.06,P0+1.15,W*0.22));g.add(bx(0.05,2.0,1.2,M_GLASS,ex-0.13,P0+1.1,W*0.22));
    for(let i=0;i<5;i++)g.add(bx(1.2,0.18,1.8,mat(0x5a5650,{roughness:0.95}),ex-0.6-i*0.3,P0-0.05-i*0.18,W*0.22));
    for(const dz of [-0.95,0.95]){for(let i=0;i<5;i++)g.add(cyl(0.04,0.05,0.8,wh,ex-0.5-i*0.32,P0+0.4-i*0.18,W*0.22+dz,8));const r=bx(1.7,0.08,0.1,wh,ex-1.15,P0+0.45,W*0.22+dz);r.rotation.z=0.5;g.add(r)}
    g.add(bx(1.3,0.12,2.2,wh,ex-0.65,P0+H-0.35,W*0.22));for(let i=0;i<7;i++)g.add(cyl(0.035,0.04,0.7,wh,ex-1.25,P0+H,W*0.22-0.95+i*0.32,8));g.add(bx(0.08,0.07,2.2,wh,ex-1.25,P0+H+0.38,W*0.22));
    addWin(g,ex,P0+H+0.9,W*0.22,1.1,1.6,'nx',fr,1)}
  // side deck with a pergola (the big house)
  if(o.deck){const dz=W/2,dk=mat(0x6e604c,{roughness:0.9});g.add(bx(L*0.45,0.12,3,dk,L*0.2,P0+0.6,dz+1.5));for(const x of [L*0.2-L*0.22,L*0.2+L*0.22])for(const z of [dz+0.1,dz+2.9]){g.add(bx(0.12,2.6,0.12,dk,x,P0+1.9,z));g.add(bx(0.12,1.2,0.12,dk,x,P0,z))}
    for(let i=0;i<7;i++)g.add(bx(0.08,0.12,3,dk,L*0.2-L*0.22+i*L*0.44/6,P0+3.2,dz+1.5));g.add(bx(L*0.45,0.12,0.12,dk,L*0.2,P0+3.1,dz+2.9));
    for(let i=0;i<9;i++)g.add(sph(0.35,mat(0x4a7a30,{roughness:0.9}),L*0.2-L*0.2+i*L*0.05,P0+3.35,dz+0.6+(i%3)*0.8,1,0.5,1))}
  g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});return g}
function placeOnFootprint(mk,x,y){const b=BLD.find(q=>Math.hypot(q.cx-x,q.cy-y)<4);if(!b)return null;const o=obbOf(b.pts,b.n);if(!o)return null;
  let L=o.u1-o.u0,W=o.v1-o.v0,ux=o.ux,uy=o.uy;const cu=(o.u0+o.u1)/2,cv=(o.v0+o.v1)/2;const cx=cu*ux-cv*uy,cy=cu*uy+cv*ux;
  if(W>L){const t=L;L=W;W=t;const nx=-uy,ny=ux;ux=nx;uy=ny}
  if(ux<0){ux=-ux;uy=-uy}
  let g=mk(L,W);let gmin=1e9;for(let i=0;i<b.n;i++)gmin=Math.min(gmin,groundAt(b.pts[2*i],b.pts[2*i+1]));g.position.set(cx,gmin,cy);g.rotation.y=-Math.atan2(uy,ux);g=mergeStatic(g);scene.add(g);return {g,ux,uy,cx,cy}}
// ---------- Jonas's place, rebuilt from Google Earth's 3D view (visual reference only; shapes drawn by hand) ----------
// footprints and frames are in JPB (b_core.js). Each builder works in its house's local frame: x along JPB.a, z across.
function tileTexC(base,seed){const c=document.createElement('canvas');c.width=64;c.height=64;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,64,64);const r=mulberry32(seed||3);
  for(let row=0;row<4;row++){x.fillStyle='rgba(0,0,0,0.25)';x.fillRect(0,row*16+13,64,3);for(let k=0;k<4;k++){const v=r();x.fillStyle=v<0.5?`rgba(0,0,0,${0.05+v*0.12})`:`rgba(255,220,200,${(v-0.5)*0.12})`;x.fillRect(k*16+(row%2)*8,row*16,15,13)}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t}
function verandaTex(){const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');x.fillStyle='#f4f2ec';x.fillRect(0,0,64,128);
  x.fillStyle='#26323c';for(const [y0,y1] of [[14,70],[76,96]])for(let i=0;i<2;i++)x.fillRect(5+i*29,y0,25,y1-y0);x.fillStyle='rgba(255,255,255,0.18)';x.fillRect(8,16,6,50);x.fillRect(37,16,6,50);
  x.fillStyle='#e8e4da';x.fillRect(0,100,64,28);x.fillStyle='rgba(0,0,0,0.08)';for(let i=0;i<64;i+=8)x.fillRect(i,100,1,28);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t}
function garageDoorTex(){const c=document.createElement('canvas');c.width=64;c.height=64;const x=c.getContext('2d');x.fillStyle='#e9e7e0';x.fillRect(0,0,64,64);x.fillStyle='rgba(0,0,0,0.16)';for(let i=1;i<5;i++)x.fillRect(0,i*13,64,2);x.fillStyle='rgba(0,0,0,0.07)';for(let i=0;i<64;i+=4)x.fillRect(i,0,1,64);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
// window turned to face any direction (yaw: 0 faces local +z)
function winYaw(g,x,y,z,w,h,yaw,fr,big){const t=new THREE.Group();addWin(t,0,0,0,w,h,'z',fr,big);t.position.set(x,y,z);t.rotation.y=yaw;g.add(t)}
// a gambrel-roofed body: ridge along local z (length L), width W along x, walls H high on a plinth P0
function gamBody(L,W,o){const g=new THREE.Group();const wallM=new THREE.MeshStandardMaterial({map:panelTex(o.wall),roughness:0.85});const wh=mat(0xf6f4ee,{roughness:0.6});
  const tile=new THREE.MeshStandardMaterial({map:tileTexC(o.tile,o.seed),roughness:0.85});const P0=o.P0,H=o.H,h1=o.h1,h2=o.h2,in1=o.in1,hw=W/2,ov=0.4,LL=L+ov*2;
  g.add(bx(W+0.12,P0+1.6,L+0.12,mat(0x6c6862,{roughness:0.95}),0,P0/2-0.8,0));
  g.add(texBox(W,H,L,wallM,0,P0+H/2,0,1,1));
  const prof=new THREE.Shape();prof.moveTo(-hw,0);prof.lineTo(hw,0);prof.lineTo(hw-in1,h1);prof.lineTo(0,h1+h2);prof.lineTo(-hw+in1,h1);prof.lineTo(-hw,0);
  for(const sz of [-1,1]){const m=new THREE.Mesh(new THREE.ShapeGeometry(prof),wallM);m.position.set(0,P0+H,sz*(L/2+0.005));if(sz<0)m.rotation.y=Math.PI;g.add(m)}
  const slab=(sx,x0,y0,x1,y1,ext)=>{const dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy),s=l+ext;const geo=new THREE.BoxGeometry(s,0.09,LL);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++){const a=uv.getX(i),b=uv.getY(i);uv.setXY(i,b*LL/0.6,a*s/0.6)}
    const m=new THREE.Mesh(geo,tile);m.rotation.z=Math.atan2(dy,dx);const nx=sx*dy/l,ny=-sx*dx/l;m.position.set((x0+x1)/2-dx/l*(ext/2-0.05)+nx*0.05,P0+H+(y0+y1)/2-dy/l*(ext/2-0.05)+ny*0.05,0);m.castShadow=true;m.receiveShadow=true;g.add(m)};
  for(const sx of [-1,1]){slab(sx,sx*hw,0,sx*(hw-in1),h1,0.45);slab(sx,sx*(hw-in1),h1,0,h1+h2,0.12)}
  g.add(bx(0.24,0.14,LL,mat(0x5a2a22,{roughness:0.8}),0,P0+H+h1+h2+0.06,0));
  for(const sz of [-1,1]){const z=sz*(L/2+0.09);const seg=(x0,y0,x1,y1)=>{const l=Math.hypot(x1-x0,y1-y0);const b=bx(l+0.1,0.2,0.08,wh,(x0+x1)/2,P0+H+(y0+y1)/2,z);b.rotation.z=Math.atan2(y1-y0,x1-x0);g.add(b)};
    seg(-hw-0.15,-0.06,-hw+in1,h1);seg(-hw+in1,h1,0,h1+h2);seg(0,h1+h2,hw-in1,h1);seg(hw-in1,h1,hw+0.15,-0.06);
    for(const sx of [-1,1])g.add(bx(0.18,H,0.18,wh,sx*W/2,P0+H/2,sz*L/2))}
  for(const sx of [-1,1])g.add(bx(0.07,0.26,L,wh,sx*(W/2+0.04),P0+H-0.13,0));
  g.add(bx(W+0.2,0.16,0.07,wh,0,P0+H+0.02,L/2+0.04));g.add(bx(W+0.2,0.16,0.07,wh,0,P0+H+0.02,-L/2-0.04));
  return g}
// the big house (nr 10): two-storey ochre villa, gambrel roof gable to the drive, glazed bay with a balcony and wide white stairs,
// a two-storey west wing ending in a round bay, and a lower east wing
function makeHouse10(){const g=new THREE.Group();const WALL='#dba35e',TILE='#a64a32';const wallM=new THREE.MeshStandardMaterial({map:panelTex(WALL),roughness:0.85});
  const wh=mat(0xf6f4ee,{roughness:0.6}),fr=mat(0xf2f0ea,{roughness:0.5}),brick=mat(0x8a3a2a,{roughness:0.9}),plinth=mat(0x6c6862,{roughness:0.95});
  const tile=new THREE.MeshStandardMaterial({map:tileTexC(TILE,7),roughness:0.85});const ver=new THREE.MeshStandardMaterial({map:verandaTex(),roughness:0.5});
  const P0=1.0,H=5.5,h1=3.0,h2=1.6,in1=1.35,zf=5.4,zb=-5.8;
  const mb=gamBody(11.2,10.8,{wall:WALL,tile:TILE,P0,H,h1,h2,in1,seed:7});mb.position.z=-0.2;g.add(mb);
  // front gable (+z, to the drive)
  for(const x of [-3.6,3.7]){addWin(g,x,P0+1.5,zf,1.15,1.5,'z',fr,1);addWin(g,x,P0+4.1,zf,1.15,1.5,'z',fr,1)}
  addWin(g,0.2,P0+4.15,zf,1.05,2.1,'z',fr,1);addWin(g,-0.65,P0+H+1.35,zf,0.85,1.15,'z',fr);addWin(g,0.95,P0+H+1.35,zf,0.85,1.15,'z',fr);addWin(g,0.15,P0+H+h1+0.45,zf,0.7,0.5,'z',fr);
  // glazed bay with the balcony on top
  { const bw=3.4,bd=1.6,bh=3.0,bxc=0.2,bz=zf+bd/2;const geo=new THREE.BoxGeometry(bw,bh,bd);const uv=geo.attributes.uv;const nrm=geo.attributes.normal;for(let i=0;i<uv.count;i++){const nx=Math.abs(nrm.getX(i));uv.setXY(i,uv.getX(i)*(nx>0.5?bd:bw)/1.2,uv.getY(i))}
    const m=new THREE.Mesh(geo,[ver,ver,wh,wh,ver,ver]);m.position.set(bxc,P0+bh/2,bz);g.add(m);g.add(bx(bw+0.3,0.16,bd+0.3,wh,bxc,P0+bh+0.08,bz));
    g.add(bx(bw+0.2,0.6,bd+0.2,plinth,bxc,P0-0.3,bz));
    const rail=(x0,z0,x1,z1)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.max(2,Math.round(l/0.16));for(let i=0;i<=n;i++){const t=i/n;g.add(bx(0.05,0.85,0.05,wh,x0+(x1-x0)*t,P0+bh+0.6,z0+(z1-z0)*t))}const r=bx(l+0.08,0.08,0.1,wh,(x0+x1)/2,P0+bh+1.05,(z0+z1)/2);r.rotation.y=-Math.atan2(z1-z0,x1-x0);g.add(r)};
    const xa=bxc-bw/2-0.1,xb=bxc+bw/2+0.1,zc=zf+bd+0.1;rail(xa,zf+0.05,xa,zc);rail(xa,zc,xb,zc);rail(xb,zc,xb,zf+0.05);
    // wide white stairs down to the drive, wider at the bottom
    const n=6;for(let i=0;i<n;i++){const top=P0*(1-(i+1)/(n+1));const w=2.6+i*0.26;g.add(bx(w,top+0.6,0.42,wh,bxc,(top-0.6)/2,zc+0.1+i*0.4))}
    for(const sx of [-1,1]){const cheek=bx(0.22,P0+0.5,2.6,wh,bxc+sx*1.8,P0/2-0.25,zc+1.2);cheek.rotation.y=sx*0.2;g.add(cheek)}}
  // back gable (-z): windows and a small bay window
  for(const x of [-3.5,3.6]){addWin(g,x,P0+1.5,zb,1.15,1.5,'nz',fr,1);addWin(g,x,P0+4.1,zb,1.15,1.5,'nz',fr,1)}
  addWin(g,-0.3,P0+4.1,zb,1.1,1.5,'nz',fr,1);addWin(g,-0.75,P0+H+1.35,zb,0.85,1.15,'nz',fr);addWin(g,0.75,P0+H+1.35,zb,0.85,1.15,'nz',fr);
  { g.add(bx(2.4,2.1,0.8,wh,-0.3,P0+1.55,zb-0.4));for(const x of [-0.95,-0.3,0.35])addWin(g,x,P0+1.6,zb-0.8,0.55,1.4,'nz',fr);g.add(bx(2.7,0.14,1.0,tile,-0.3,P0+2.66,zb-0.45))}
  // long sides
  for(const z of [-4.3,4.1]){addWin(g,-5.4,P0+1.5,z,1.15,1.5,'nx',fr,1);addWin(g,-5.4,P0+4.1,z,1.15,1.5,'nx',fr,1)}
  // chimneys on the ridge
  g.add(bx(0.75,2.2,0.75,brick,-0.4,P0+H+h1+h2+0.4,-2.8));g.add(bx(0.6,1.8,0.6,brick,0.5,P0+H+h1+h2+0.3,1.6));
  // west wing: two storeys, gable roof running out to the west, ending in a round bay with a glazed veranda below
  { const x0=-8.6,x1=-5.4,z0=-2.6,z1=2.7,Hw=4.9,rise=2.1,cz=(z0+z1)/2,D=z1-z0,len=x1-x0;g.add(bx(len,P0+1.6,D,plinth,(x0+x1)/2,P0/2-0.8,cz));
    g.add(texBox(len,Hw,D,wallM,(x0+x1)/2,P0+Hw/2,cz,1,1));
    for(const sz of [-1,1]){const s=Math.hypot(D/2,rise)+0.5,ang=Math.atan2(rise,D/2);const geo=new THREE.BoxGeometry(len+0.4,0.09,s);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(len+0.4)/0.6,uv.getY(i)*s/0.6);
      const p=new THREE.Mesh(geo,tile);p.rotation.x=sz*ang;p.position.set((x0+x1)/2-0.2,P0+Hw+rise/2-0.12,cz+sz*(D/4+0.2));g.add(p)}
    const tri=gableTri(D,rise,wallM);tri.position.set(x0-0.005,P0+Hw,cz);tri.rotation.y=-Math.PI/2;g.add(tri);
    addWin(g,(x0+x1)/2,P0+4.0,z1,1.0,1.4,'z',fr,1);addWin(g,(x0+x1)/2,P0+1.5,z1,1.0,1.45,'z',fr,1);addWin(g,(x0+x1)/2,P0+1.5,z0,1.0,1.45,'nz',fr,1);addWin(g,(x0+x1)/2,P0+4.0,z0,1.0,1.4,'nz',fr,1);
    const R=2.15,bx0=x0,h1b=2.7,h2b=2.2;
    const low=new THREE.Mesh(new THREE.CylinderGeometry(R,R,h1b,20,1,true,Math.PI,Math.PI),ver);const uv=low.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*Math.PI*R/1.1);low.position.set(bx0,P0+h1b/2,cz);g.add(low);
    const up=new THREE.Mesh(new THREE.CylinderGeometry(R,R,h2b,20,1,true,Math.PI,Math.PI),wallM);const uv2=up.geometry.attributes.uv;for(let i=0;i<uv2.count;i++)uv2.setXY(i,uv2.getX(i)*Math.PI*R,uv2.getY(i)*h2b);up.position.set(bx0,P0+h1b+h2b/2,cz);g.add(up);
    g.add(new THREE.Mesh(new THREE.CylinderGeometry(R+0.12,R+0.12,0.16,20,1,false,Math.PI,Math.PI),wh).translateX(bx0).translateY(P0+h1b).translateZ(cz));
    const pl=new THREE.Mesh(new THREE.CylinderGeometry(R+0.06,R+0.06,P0+1.6,20,1,false,Math.PI,Math.PI),plinth);pl.position.set(bx0,P0/2-0.8,cz);g.add(pl);
    for(const a of [-2.25,-1.57,-0.9]){winYaw(g,bx0+Math.sin(a)*R,P0+h1b+1.05,cz+Math.cos(a)*R,0.8,1.2,a,fr)}
    const cone=new THREE.Mesh(new THREE.ConeGeometry(R+0.35,1.9,20,1,true,Math.PI,Math.PI),tile);const cu=cone.geometry.attributes.uv;for(let i=0;i<cu.count;i++)cu.setXY(i,cu.getX(i)*8,cu.getY(i)*4);cone.position.set(bx0,P0+h1b+h2b+0.95,cz);g.add(cone)}
  // east wing: lower, roof sloping to the east, windows to the east and the drive
  { const x0=5.4,x1=7.7,z0=-4.6,z1=4.8,He=4.4,rise=1.7,cz=(z0+z1)/2,D=z1-z0,len=x1-x0;g.add(bx(len,P0+1.6,D,plinth,(x0+x1)/2,P0/2-0.8,cz));g.add(texBox(len,He,D,wallM,(x0+x1)/2,P0+He/2,cz,1,1));
    const s=Math.hypot(len+0.4,rise)+0.1,ang=Math.atan2(rise,len+0.4);const geo=new THREE.BoxGeometry(s,0.09,D+0.6);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++){const a=uv.getX(i),b=uv.getY(i);uv.setXY(i,b*(D+0.6)/0.6,a*s/0.6)}
    const rf=new THREE.Mesh(geo,tile);rf.rotation.z=-ang;rf.position.set((x0+x1+0.4)/2,P0+He+rise/2-0.1,cz);g.add(rf);
    for(const sz of [-1,1]){const sh=new THREE.Shape();if(sz>0){sh.moveTo(x0,0);sh.lineTo(x1,0);sh.lineTo(x0,rise)}else{sh.moveTo(-x1,0);sh.lineTo(-x0,0);sh.lineTo(-x0,rise)}sh.closePath();
      const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),wallM);m.position.set(0,P0+He,sz>0?z1+0.005:z0-0.005);if(sz<0)m.rotation.y=Math.PI;g.add(m)}
    for(const z of [-2.6,0,2.6]){addWin(g,x1,P0+1.5,z,1.05,1.4,'x',fr,1);addWin(g,x1,P0+3.5,z,0.95,1.2,'x',fr)}addWin(g,(x0+x1)/2,P0+1.5,z1,0.95,1.4,'z',fr,1);addWin(g,(x0+x1)/2,P0+3.5,z1,0.9,1.2,'z',fr);
    for(const z of [z0,z1])for(const x of [x1])g.add(bx(0.17,He,0.17,wh,x,P0+He/2,z));
    g.add(bx(0.6,1.6,0.6,brick,6.0,P0+He+rise+0.2,-3.0))}
  g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});return g}
// the white garage with a red tiled roof; the door is in the gable that faces the drive (-x)
function makeGarage(){const g=new THREE.Group();const L=6.3,W=5.8,P0=0.2,H=2.6,rise=1.45;const wallM=new THREE.MeshStandardMaterial({map:panelTex('#ecebe5'),roughness:0.85});
  const tile=new THREE.MeshStandardMaterial({map:tileTexC('#a64a32',9),roughness:0.85});const wh=mat(0xf6f4ee,{roughness:0.6}),fr=mat(0xf2f0ea,{roughness:0.5});
  g.add(bx(L+0.1,P0+1.2,W+0.1,mat(0x6c6862,{roughness:0.95}),0,P0/2-0.6,0));g.add(texBox(L,H,W,wallM,0,P0+H/2,0,1,1));
  for(const sx of [-1,1]){const t=gableTri(W,rise,wallM);t.position.set(sx*(L/2+0.005),P0+H,0);t.rotation.y=sx*Math.PI/2;g.add(t)}
  for(const sz of [-1,1]){const s=Math.hypot(W/2,rise)+0.45,ang=Math.atan2(rise,W/2);const geo=new THREE.BoxGeometry(L+0.6,0.09,s);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(L+0.6)/0.6,uv.getY(i)*s/0.6);
    const p=new THREE.Mesh(geo,tile);p.rotation.x=sz*ang;p.position.set(0,P0+H+rise/2-0.1,sz*(W/4+0.2));g.add(p)}
  g.add(bx(L+0.6,0.12,0.22,mat(0x5a2a22,{roughness:0.8}),0,P0+H+rise+0.03,0));
  const door=new THREE.Mesh(new THREE.BoxGeometry(0.06,2.15,2.7),new THREE.MeshStandardMaterial({map:garageDoorTex(),roughness:0.6}));door.position.set(-L/2-0.03,P0+1.08,0.3);g.add(door);
  g.add(bx(0.1,0.12,2.95,wh,-L/2-0.05,P0+2.2,0.3));
  addWin(g,-0.9,P0+1.5,W/2,0.9,0.9,'z',fr);g.add(bx(0.9,2.0,0.06,mat(0xd8d4ca,{roughness:0.7}),1.6,P0+1.0,W/2+0.03));addWin(g,L/2,P0+1.5,0,0.8,0.8,'x',fr);
  for(const sx of [-1,1])for(const sz of [-1,1])g.add(bx(0.15,H,0.15,wh,sx*L/2,P0+H/2,sz*W/2));
  g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});return g}
// the ochre house south-east of the drive: one and a half storeys, brown gambrel roof, wall dormer to the drive, red-roofed porch, deck at the south gable
function makeHouseC(){const g=new THREE.Group();const WALL='#d49c63',TILE='#6c3a2e',L=10.4,W=6.2,P0=0.6,H=3.0,h1=2.5,h2=1.3,in1=0.85;
  const wallM=new THREE.MeshStandardMaterial({map:panelTex(WALL),roughness:0.85});const tile=new THREE.MeshStandardMaterial({map:tileTexC(TILE,11),roughness:0.85});const tileR=new THREE.MeshStandardMaterial({map:tileTexC('#a64a32',12),roughness:0.85});
  const wh=mat(0xf6f4ee,{roughness:0.6}),fr=mat(0xf2f0ea,{roughness:0.5}),deck=mat(0x8a7a62,{roughness:0.9}),brick=mat(0x8a3a2a,{roughness:0.9});
  g.add(gamBody(L,W,{wall:WALL,tile:TILE,P0,H,h1,h2,in1,seed:11}));
  for(const sz of [-1,1]){const z=sz*L/2,f=sz>0?'z':'nz';addWin(g,-1.5,P0+1.5,z,1.1,1.4,f,fr,1);addWin(g,1.5,P0+1.5,z,1.1,1.4,f,fr,1);addWin(g,-0.65,P0+H+1.15,z,0.85,1.1,f,fr);addWin(g,0.65,P0+H+1.15,z,0.85,1.1,f,fr);addWin(g,0,P0+H+h1+0.42,z,0.6,0.42,f,fr)}
  for(const z of [-3.4,2.4,4.0])addWin(g,-W/2,P0+1.5,z,1.05,1.35,'nx',fr,1);for(const z of [-3.6,1.4,3.6])addWin(g,W/2,P0+1.5,z,1.05,1.35,'x',fr,1);
  // wall dormer on the west side
  { const dw=2.6,dx0=-W/2,dx1=-W/2+1.7,dh=1.9,rise=1.0;g.add(texBox(dx1-dx0,dh,dw,wallM,(dx0+dx1)/2,P0+H+dh/2,-0.6,1,1));const t=gableTri(dw,rise,wallM);t.position.set(dx0-0.005,P0+H+dh,-0.6);t.rotation.y=-Math.PI/2;g.add(t);
    for(const sz of [-1,1]){const s=Math.hypot(dw/2,rise)+0.3,a=Math.atan2(rise,dw/2);const p=bx(dx1-dx0+0.3,0.08,s,tile,(dx0+dx1)/2-0.15,P0+H+dh+rise/2-0.05,-0.6+sz*(dw/4+0.1));p.rotation.x=sz*a;g.add(p)}
    addWin(g,dx0,P0+H+0.95,-1.05,0.8,1.1,'nx',fr);addWin(g,dx0,P0+H+0.95,-0.15,0.8,1.1,'nx',fr);for(const sz of [-1,1])g.add(bx(0.14,dh,0.14,wh,dx0,P0+H+dh/2,-0.6+sz*dw/2))}
  // red-roofed porch on the east side, door facing east
  { const px0=W/2,px1=W/2+1.7,pz0=-3.0,pz1=-0.8,ph=2.5;g.add(texBox(px1-px0,ph,pz1-pz0,wallM,(px0+px1)/2,P0+ph/2,(pz0+pz1)/2,1,1));
    const s=Math.hypot(px1-px0+0.3,0.7)+0.1,a=Math.atan2(0.7,px1-px0+0.3);const rf=bx(s,0.08,pz1-pz0+0.5,tileR,(px0+px1+0.3)/2,P0+ph+0.3,(pz0+pz1)/2);rf.rotation.z=-a;g.add(rf);
    g.add(bx(0.06,2.0,0.95,mat(0xe8e4da,{roughness:0.6}),px1+0.03,P0+1.0,(pz0+pz1)/2));for(let i=0;i<3;i++)g.add(bx(0.4,0.15,1.3,mat(0x6c6862,{roughness:0.95}),px1+0.25+i*0.3,P0-0.1-i*0.17,(pz0+pz1)/2))}
  // deck at the south gable with a white railing, steps down on the west side
  { const z0=L/2,z1=L/2+2.8,x0=-W/2-0.5,x1=W/2+0.5;g.add(bx(x1-x0,0.12,z1-z0,deck,(x0+x1)/2,P0-0.06,(z0+z1)/2));for(const x of [x0+0.1,x1-0.1])for(const z of [z0+0.3,z1-0.1])g.add(bx(0.12,P0+1.2,0.12,deck,x,(P0-1.2)/2,z));
    const rail=(ax,az,bx2,bz)=>{const l=Math.hypot(bx2-ax,bz-az),n=Math.max(2,Math.round(l/0.14));for(let i=0;i<=n;i++){const t=i/n;g.add(bx(0.04,0.8,0.04,wh,ax+(bx2-ax)*t,P0+0.4,az+(bz-az)*t))}const r=bx(l+0.06,0.07,0.1,wh,(ax+bx2)/2,P0+0.84,(az+bz)/2);r.rotation.y=-Math.atan2(bz-az,bx2-ax);g.add(r)};
    rail(x1,z0,x1,z1);rail(x1,z1,x0,z1);rail(x0,z1,x0,z0+1.4);for(let i=0;i<3;i++)g.add(bx(0.4,0.15,1.2,deck,x0-0.25-i*0.3,P0-0.12-i*0.18,z0+0.75))}
  g.add(bx(0.6,1.5,0.6,brick,0,P0+H+h1+h2+0.25,-2.7));
  g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});return g}
// round hedge around the white pavilion north-east of the big house, open to the east
function makeRoundHedge(cx,cy,R){const g=new THREE.Group();const m1=mat(0x2c4424,{roughness:0.95}),m2=mat(0x35512a,{roughness:0.95});const r=mulberry32(23);
  for(let t=1.0;t<5.8;t+=0.24){const x=cx+Math.cos(t)*R,y=cy+Math.sin(t)*R;const h=1.5+r()*0.25;const s=sph(0.75,r()<0.5?m1:m2,x,groundAt(x,y)+h*0.55,y,1.0,h*0.62,1.0);g.add(s)}return g}
function placeJP(mk,c,extraPts){const g=mk();const ca=Math.cos(c.a),sa=Math.sin(c.a);let gmin=1e9;const pts=[];for(const r of c.parts)pts.push([r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]);for(const p of (extraPts||[]))pts.push(p);
  for(const [u,v] of pts)gmin=Math.min(gmin,groundAt(c.x+u*ca-v*sa,c.y+u*sa+v*ca));g.position.set(c.x,gmin,c.y);g.rotation.y=-c.a;scene.add(mergeStatic(g));return g}
function addJonasHouses(){placeJP(makeHouse10,JPB.h10,[[0.2,9.0]]);placeJP(makeGarage,JPB.gar);placeJP(makeHouseC,JPB.hc,[[0,7.6]]);try{scene.add(mergeStatic(makeRoundHedge(1243.6,-736.8,4.3)))}catch(e){console.error('hedge',e)}}
function makeAppleTree(r){const g=new THREE.Group();const bark=mat(0x5a4a3c,{roughness:1});const t=cyl(0.09,0.14,1.4,bark,0,0.7,0,7);t.rotation.z=(r()-0.5)*0.3;g.add(t);
  const leaf=mat(0x5e8a3a,{roughness:0.9}),leaf2=mat(0x739a44,{roughness:0.9}),bl=mat(0xf6f0f0,{roughness:0.8});
  for(let i=0;i<7;i++){const a=r()*TAU,d=0.3+r()*0.9;g.add(sph(0.6+r()*0.4,i%2?leaf:leaf2,Math.cos(a)*d,1.8+r()*0.8,Math.sin(a)*d,1,0.75,1))}
  for(let i=0;i<14;i++){const a=r()*TAU,d=0.4+r()*1.1;g.add(sph(0.07,bl,Math.cos(a)*d,1.9+r()*0.9,Math.sin(a)*d))}return g}
// covered pool and small greenhouse east of the villa (Skarpö, around 1258,-760; traced from the aerial view)
function makePoolCover(){const g=new THREE.Group();const wood=mat(0x8a7a62,{roughness:0.9}),alu=mat(0xc8ccce,{roughness:0.35,metalness:0.6}),liner=mat(0x4f9fb8,{roughness:0.5}),
    water=new THREE.MeshStandardMaterial({color:0x3f93ad,roughness:0.08,metalness:0.1,transparent:true,opacity:0.82}),
    poly=new THREE.MeshStandardMaterial({color:0xe2ebe6,roughness:0.15,metalness:0,transparent:true,opacity:0.32,side:THREE.DoubleSide,depthWrite:false});
  const T=0.35;// deck top
  const pu0=-2.4,pu1=7.4,pv=1.85;// pool hole
  g.add(bx(8.5-pu1,T,7,wood,(pu1+8.5)/2,T/2,0));g.add(bx(pu0+8.5,T,7,wood,(pu0-8.5)/2,T/2,0));
  for(const s of [-1,1])g.add(bx(pu1-pu0,T,3.5-pv,wood,(pu0+pu1)/2,T/2,s*(pv+3.5)/2));
  g.add(bx(pu1-pu0,0.06,pv*2,liner,(pu0+pu1)/2,-0.9,0));
  for(const s of [-1,1]){g.add(bx(pu1-pu0,1.2,0.05,liner,(pu0+pu1)/2,-0.3,s*pv));g.add(bx(0.05,1.2,pv*2,liner,s<0?pu0:pu1,-0.3,0))}
  {const w=new THREE.Mesh(new THREE.PlaneGeometry(pu1-pu0,pv*2),water);w.rotation.x=-Math.PI/2;w.position.set((pu0+pu1)/2,T-0.12,0);g.add(w)}
  // arched polycarbonate cover on low aluminium rails
  const u0=-3,u1=8,hw=2.6,h=1.6,B=T+0.3,R=(hw*hw+h*h)/(2*h),yc=B+h-R,f0=Math.asin(hw/R),N=16;
  for(const s of [-1,1])g.add(bx(u1-u0,0.3,0.08,alu,(u0+u1)/2,T+0.15,s*hw));
  for(const s of [-1,1])g.add(bx(0.08,0.3,hw*2,alu,s<0?u0:u1,T+0.15,0));
  {const pos=[],idx=[];for(let i=0;i<=N;i++){const f=-f0+2*f0*i/N,v=R*Math.sin(f),y=yc+R*Math.cos(f);pos.push(u0,y,v,u1,y,v)}
   for(let i=0;i<N;i++){const a=2*i;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
   const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();g.add(new THREE.Mesh(geo,poly));
   const sh=new THREE.Shape();sh.moveTo(-hw,B);for(let i=1;i<=N;i++){const f=-f0+2*f0*i/N;sh.lineTo(R*Math.sin(f),yc+R*Math.cos(f))}sh.lineTo(-hw,B);
   for(const u of [u0,u1]){const e=new THREE.Mesh(new THREE.ShapeGeometry(sh),poly);e.rotation.y=Math.PI/2;e.position.x=u;g.add(e)}}
  for(let k=0;k<=5;k++){const u=u0+(u1-u0)*k/5;const t=new THREE.Mesh(new THREE.TorusGeometry(R,0.035,4,18,2*f0),alu);t.rotation.set(0,Math.PI/2,Math.PI/2-f0);t.position.set(u,yc,0);g.add(t)}
  return g}
function makeGlasshouse(){const g=new THREE.Group();const fr=mat(0xeeeeea,{roughness:0.5}),base=mat(0x7a6a5a,{roughness:0.9}),
    gl=new THREE.MeshStandardMaterial({color:0xdde8e8,roughness:0.08,metalness:0.1,transparent:true,opacity:0.3,side:THREE.DoubleSide,depthWrite:false});
  const L=3,W=2.4,H=1.9,P=0.8;g.add(bx(L,0.3,W,base,0,0.15,0));
  for(const s of [-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(L,H-0.3),gl);p.position.set(0,0.3+(H-0.3)/2,s*W/2);g.add(p);const e=new THREE.Mesh(new THREE.PlaneGeometry(W,H-0.3),gl);e.rotation.y=Math.PI/2;e.position.set(s*L/2,0.3+(H-0.3)/2,0);g.add(e)}
  const sl=Math.hypot(W/2,P),an=Math.atan2(P,W/2);
  for(const s of [-1,1]){const r=new THREE.Mesh(new THREE.PlaneGeometry(L,sl),gl);r.rotation.x=s>0?-(Math.PI/2-an):(Math.PI/2-an);r.rotation.order='YXZ';r.position.set(0,H+P/2,s*W/4);g.add(r)}
  {const sh=new THREE.Shape();sh.moveTo(-W/2,H);sh.lineTo(W/2,H);sh.lineTo(0,H+P);sh.lineTo(-W/2,H);for(const s of [-1,1]){const e=new THREE.Mesh(new THREE.ShapeGeometry(sh),gl);e.rotation.y=Math.PI/2;e.position.x=s*L/2;g.add(e)}}
  for(const x of [-L/2,-L/6,L/6,L/2])for(const z of [-W/2,W/2])g.add(bx(0.05,H-0.3,0.05,fr,x,0.3+(H-0.3)/2,z));
  for(const z of [-W/2,W/2])g.add(bx(L,0.05,0.05,fr,0,H,z));g.add(bx(L,0.06,0.06,fr,0,H+P,0));
  for(const x of [-L/2,L/2])for(const s of [-1,1]){const b=bx(0.05,sl,0.05,fr,x,H+P/2,s*W/4);b.rotation.x=-s*(Math.PI/2-an);g.add(b)}
  return g}
// Oskar-Fredriksborg: granite scarp wall along the fort outline and three round concrete gun pits
function makeRindoFort(){const g=new THREE.Group();if(!RINDO_O)return g;const tex=graniteTex();tex.repeat.set(1,1);
  const st=new THREE.MeshStandardMaterial({map:tex,color:0xd8d4cc,roughness:0.93});const con=mat(0x9a9890,{roughness:0.9}),dk=mat(0x3a3a38,{roughness:0.9}),gun=mat(0x2e3230,{roughness:0.5,metalness:0.5});
  const P=RINDO_O,n=P.length/2-1;
  for(let i=0;i<n;i++){const ax=P[2*i],ay=P[2*i+1],bx2=P[2*i+2],by=P[2*i+3];const L=Math.hypot(bx2-ax,by-ay);if(L<0.5)continue;const segs=Math.max(1,Math.ceil(L/6));
    for(let s2=0;s2<segs;s2++){const t0=s2/segs,t1=(s2+1)/segs,x0=ax+(bx2-ax)*t0,y0=ay+(by-ay)*t0,x1=ax+(bx2-ax)*t1,y1=ay+(by-ay)*t1;const l=Math.hypot(x1-x0,y1-y0);
      const g0=Math.min(groundAt(x0,y0),groundAt(x1,y1)),g1=Math.max(groundAt(x0,y0),groundAt(x1,y1));const H=g1-g0+2.6;
      const w=bx(l+0.9,H,1.1,st,(x0+x1)/2,g0-0.4+H/2,(y0+y1)/2);w.rotation.y=-Math.atan2(y1-y0,x1-x0);g.add(w)}}
  for(const [x,y] of [[4753.6,453.8],[4777.6,451.9],[4798,448.2]]){const h=groundAt(x,y);
    const ring=new THREE.Mesh(new THREE.CylinderGeometry(4,4.2,1.1,24,1,true),con);ring.material.side=THREE.DoubleSide;ring.position.set(x,h+0.45,y);g.add(ring);
    const fl=new THREE.Mesh(new THREE.CircleGeometry(3.95,24),dk);fl.rotation.x=-Math.PI/2;fl.position.set(x,h+0.05,y);g.add(fl);
    g.add(cyl(0.9,1.1,0.8,con,x,h+0.45,y,12));const b=cyl(0.14,0.18,4.2,gun,x,h+1.0,y-2.0,10);b.rotation.x=Math.PI/2-0.12;g.add(b)}
  return g}
function placeFrame(g,c,pts){const ca=Math.cos(c.a),sa=Math.sin(c.a);let gmin=1e9;for(const [u,v] of pts)gmin=Math.min(gmin,groundAt(c.x+u*ca-v*sa,c.y+u*sa+v*ca));g.position.set(c.x,gmin,c.y);g.rotation.y=-c.a;scene.add(mergeStatic(g))}
function addCustomPlaces(){
  try{placeFrame(makePoolCover(),{x:1265.3,y:-754.8,a:1.03},[[-8.5,-3.5],[8.5,-3.5],[8.5,3.5],[-8.5,3.5],[0,0]]);placeFrame(makeGlasshouse(),{x:1254.1,y:-765.6,a:1.0},[[-1.5,-1.2],[1.5,-1.2],[1.5,1.2],[-1.5,1.2]])}catch(e){console.error('pool',e)}
  try{scene.add(mergeStatic(makeRindoFort()))}catch(e){console.error('rindo fort',e)}
  // Jonas's two gambrel houses and the fruit trees along the drive
  try{addJonasHouses()}catch(e){console.error('jonas houses',e)}
  { const rd=ROADS.find(r=>r.priv);if(rd){const p=rd.pts;const rnd=mulberry32(41);let acc=0;const orch=new THREE.Group();for(let i=0;i+3<p.length;i+=2){const dx=p[i+2]-p[i],dy=p[i+3]-p[i+1],L=Math.hypot(dx,dy);for(let s=3;s<L;s+=6.5){acc++;if(acc<3)continue;const x=p[i]+dx*s/L,y=p[i+1]+dy*s/L;
      for(const sd of [-1,1]){const tx=x-dy/L*sd*4.2,ty=y+dx/L*sd*4.2;if(buildingAt(tx,ty,2.5)||groundAt(tx,ty)<0.6)continue;const t=makeAppleTree(rnd);t.position.set(tx,groundAt(tx,ty),ty);t.rotation.y=rnd()*TAU;orch.add(t)}}}scene.add(mergeStatic(orch))}}

  // the villa
  { const v=makeVilla();const cx=1203,cy=-776;let gmin=1e9;for(const [dx,dy] of [[-8,-6],[8,-6],[-8,6],[8,6],[0,0]])gmin=Math.min(gmin,groundAt(cx+dx,cy+dy));v.position.set(cx,gmin,cy);v.rotation.y=0.528;scene.add(mergeStatic(v))}
  // fence along Skarpövägen in front of the red house, with two car gates
  { const rd=ROADS.find(r=>r.name==='Skarpövägen');const raw=[1074,-622,1080,-637,1090,-662,1095,-675];const off=(rd?rd.hw:3)+2.6;const pts=[];
    for(let i=0;i<raw.length;i+=2){const a=Math.max(0,i-2),b=Math.min(raw.length-2,i+2);const dx=raw[b]-raw[a],dy=raw[b+1]-raw[a+1],L=Math.hypot(dx,dy);let nx=-dy/L,ny=dx/L;if(nx*(1055-raw[i])+ny*(-654-raw[i+1])<0){nx=-nx;ny=-ny}pts.push(raw[i]+nx*off,raw[i+1]+ny*off)}
    scene.add(mergeStatic(makePicketFence(pts,[0.3,0.72])))}
  // Rindö smedja: boom barrier and signs at the ferry ramp, and the Kajkanten sign
  { const fx=800,fy=-87;const nr=nearRoad(fx+8,fy-10,40,DRIVEF);const ax=nr?nr.a:Math.atan2(-31,20);
    const dir=nr?[Math.cos(nr.a),Math.sin(nr.a)]:[0.54,-0.84];let d=[dir[0],dir[1]];if(d[0]*(820-fx)+d[1]*(-128-fy)<0)d=[-d[0],-d[1]];
    const px=fx+d[0]*16,py=fy+d[1]*16;const side=[-d[1],d[0]];
    const boom=makeBoom();boom.position.set(px+side[0]*3.6,groundAt(px+side[0]*3.6,py+side[1]*3.6),py+side[1]*3.6);boom.rotation.y=Math.atan2(side[1],-side[0]);scene.add(boom);
    const s1=makeRoadSign('#1f5aa8','#ffffff',['VAXHOLM','FÄRJA'],1.0,0.7);s1.position.set(px-side[0]*4.2,groundAt(px-side[0]*4.2,py-side[1]*4.2),py-side[1]*4.2);s1.rotation.y=Math.atan2(-d[0],-d[1]);scene.add(s1);
    const s2=makeRoadSign('#ffffff','#202020',['VÄNTA','HÄR'],0.7,0.7);s2.position.set(px+side[0]*4.6+d[0]*3,groundAt(px+side[0]*4.6,py+side[1]*4.6),py+side[1]*4.6+d[1]*3);s2.rotation.y=s1.rotation.y;scene.add(s2);
    const kx=814,ky=-114;const kg=new THREE.Group();const post=mat(0x2a2a2c);kg.add(bx(0.1,2.4,0.1,post,-1.6,1.2,-0.09));kg.add(bx(0.1,2.4,0.1,post,1.6,1.2,-0.09));
    const board=new THREE.Mesh(new THREE.BoxGeometry(3.6,0.9,0.06),[post,post,post,post,new THREE.MeshStandardMaterial({map:(()=>{const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='#1f5aa8';x.fillRect(0,0,512,128);x.strokeStyle='#fff';x.lineWidth=6;x.strokeRect(6,6,500,116);x.fillStyle='#fff';x.font='bold 48px Arial,sans-serif';x.textBaseline='middle';x.textAlign='left';x.fillText('← Skarpö',36,38);x.textAlign='right';x.fillText('Rindö →',476,92);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})(),roughness:0.5}),post]);board.position.y=2.1;kg.add(board);
    // v58 (Jonas): on the little grass patch west of the road bend, not on the road
    {let gx=805.5,gy=-113.5,bd=null;for(let r=0;r<=6&&!bd;r+=0.5)for(let k=0;k<16&&!bd;k++){const an=k/16*Math.PI*2,x=gx+Math.cos(an)*r,y=gy+Math.sin(an)*r;const q=nearRoad(x,y,20,null);if(q&&q.d<2.2)continue;const cv=covAt(x,y);if(cv===C_PAVED||cv===C_WATER||buildingAt(x,y,1))continue;bd=[x,y]}
      const P2=bd||[gx,gy];kg.position.set(P2[0],groundAt(P2[0],P2[1]),P2[1]);window.SIGN58=[P2[0],P2[1]]}kg.rotation.y=Math.atan2(fx-kx,fy-ky);scene.add(kg)}
  // Vaxholms kastell
  scene.add(mergeStatic(makeFortress()));
  // football pitch(es)
  for(const f of FIELDS){if(f.kind)continue;const pg=makePitch(f.L,f.W);pg.position.set(f.x,f.h,f.y);pg.rotation.y=-f.a;scene.add(pg)}
  try{if(FIELDS[0])makeBall(FIELDS[0])}catch(e){console.error('ball',e)}
  // Söderhamnen quay and the Waxholms Hotell turret on its harbour corner
  scene.add(mergeStatic(makeQuay()));
  scene.add(mergeStatic(makeBalconies()));
  // the red cottage on the Vega plot by Rindövägen: chimney with smoke, lawn, apple trees, lilacs, woodpile and white garden furniture
  try{makeVega()}catch(e){console.error('vega',e)}
  try{addGardens()}catch(e){console.error('gardens',e)}
  // the old wooden ship at anchor off Rindö (59.40746 N, 18.39709 E), bow into the south-westerly
  try{makeWoodenShip(2640,-529,Math.PI*0.75)}catch(e){console.error('ship',e)}
  try{makeTreasure()}catch(e){console.error('treasure',e)}
  try{makeSubmarine(2233,-3259)}catch(e){console.error('sub',e)}
  for(const CM of CEMS)try{makeCemetery(CM)}catch(e){console.error("cemetery",e)}
  try{makeBadholmen()}catch(e){console.error('badholmen',e)}
  try{makeChinese()}catch(e){console.error('chinese',e)}
  try{makeShopfronts()}catch(e){console.error('shopfronts',e)}
  try{makeRifleSheds()}catch(e){console.error('rifle sheds',e)}
  // (the hotel and its tower are built whole in u_extra.js since v24)
}
// Söderhamnen quay: a granite wall traced along the waterline, with a flat cap and iron bollards
function makeQuay(){const X0=118,X1=305,Y0=-8,Y1=142,G=2.5,ISO=-0.25,TOP=1.45,BOT=-2.2,CAP=2.4;const nx=Math.round((X1-X0)/G),ny=Math.round((Y1-Y0)/G);const v=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)v.push(groundAt(X0+i*G,Y0+j*G));
  const segs=[];const V=(i,j)=>v[j*(nx+1)+i];const ip=(ax,ay,av,bx,by,bv)=>{const t=(ISO-av)/(bv-av);return [ax+(bx-ax)*t,ay+(by-ay)*t]};
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=X0+i*G,y=Y0+j*G;const a=V(i,j),b=V(i+1,j),c=V(i+1,j+1),d=V(i,j+1);const P=[];
    if((a>ISO)!==(b>ISO))P.push(ip(x,y,a,x+G,y,b));if((b>ISO)!==(c>ISO))P.push(ip(x+G,y,b,x+G,y+G,c));if((c>ISO)!==(d>ISO))P.push(ip(x+G,y+G,c,x,y+G,d));if((d>ISO)!==(a>ISO))P.push(ip(x,y+G,d,x,y,a));
    if(P.length>=2)segs.push([P[0],P[1]]);if(P.length===4)segs.push([P[2],P[3]])}
  const pos=[],uv=[];let acc=0;const quad=(p0,p1,p2,p3,u0,u1,v0,v1)=>{pos.push(...p0,...p1,...p2,...p0,...p2,...p3);uv.push(u0,v0,u1,v0,u1,v1,u0,v0,u1,v1,u0,v1)};
  const bol=[],rail=[];for(const [A,B] of segs){const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy);if(L<0.05)continue;let nx2=-dy/L,ny2=dx/L;const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;if(groundAt(mx+nx2*2,my+ny2*2)<groundAt(mx-nx2*2,my-ny2*2)){nx2=-nx2;ny2=-ny2}
    // n points inland; push the face a little out over the water
    const ax=A[0]-nx2*0.9,ay=A[1]-ny2*0.9,bx2=B[0]-nx2*0.9,by2=B[1]-ny2*0.9;const u0=acc/2,u1=(acc+L)/2;acc+=L;
    quad([ax,BOT,ay],[bx2,BOT,by2],[bx2,TOP,by2],[ax,TOP,ay],u0,u1,0,1.8);
    quad([ax,TOP,ay],[bx2,TOP,by2],[bx2+nx2*CAP,TOP,by2+ny2*CAP],[ax+nx2*CAP,TOP,ay+ny2*CAP],u0,u1,1.8,2.6);
    if(acc%14<L)bol.push([mx+nx2*0.5,my+ny2*0.5]);if(mx<162&&my>60)rail.push([ax+nx2*0.35,ay+ny2*0.35,bx2+nx2*0.35,by2+ny2*0.35])}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();
  const tex=graniteTex();tex.repeat.set(1,1);const m=new THREE.MeshStandardMaterial({map:tex,color:0xe6e2da,roughness:0.92,side:THREE.DoubleSide});const grp=new THREE.Group();const mesh=new THREE.Mesh(g,m);mesh.receiveShadow=true;grp.add(mesh);
  const iron=new THREE.MeshStandardMaterial({color:0x1e1f21,roughness:0.6,metalness:0.4});for(const [x,y] of bol){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.2,0.55,10),iron);c.position.set(x,TOP+0.27,y);grp.add(c);const h=new THREE.Mesh(new THREE.SphereGeometry(0.2,10,6),iron);h.position.set(x,TOP+0.55,y);grp.add(h)}
  // the steel railing along the quay edge where the road Söderhamnen runs right beside the water
  {const rm=new THREE.MeshStandardMaterial({color:0x5c6266,roughness:0.5,metalness:0.6});const rg=new THREE.Group();let carry=0;
    for(const [ax,ay,bx,by] of rail){const L=Math.hypot(bx-ax,by-ay);if(L<0.05)continue;const a=Math.atan2(by-ay,bx-ax);
      for(const hh of [1.0,0.55]){const r=new THREE.Mesh(new THREE.BoxGeometry(L+0.04,0.05,0.05),rm);r.position.set((ax+bx)/2,TOP+hh,(ay+by)/2);r.rotation.y=-a;rg.add(r)}
      carry+=L;if(carry>2){carry=0;const po=new THREE.Mesh(new THREE.BoxGeometry(0.06,1.02,0.06),rm);po.position.set(ax,TOP+0.51,ay);rg.add(po)}}
    grp.add(rg)}
  return grp}
// balconies on the blocks that have them (HOUSE_OV balc: the direction they face): concrete slab, white panels, dark handrail
function makeBalconies(){const g=new THREE.Group();const slab=new THREE.MeshStandardMaterial({color:0xd8d6d0,roughness:0.85}),pan=new THREE.MeshStandardMaterial({color:0xf2f0ea,roughness:0.6}),rail=new THREE.MeshStandardMaterial({color:0x3a3d40,roughness:0.5,metalness:0.5});
  for(const o of HOUSE_OV){if(!o.balc)continue;const b=BLD.find(q=>Math.hypot(q.cx-o.x,q.cy-o.y)<4);if(!b)continue;const st=styleOf(b);const P=b.pts,n=b.n;
    let gmin=1e9,gmax=-1e9;for(let i=0;i<n;i++){const h=groundAt(P[2*i],P[2*i+1]);gmin=Math.min(gmin,h);gmax=Math.max(gmax,h)}gmax=Math.max(gmax,0.6);const f0=Math.max(0.7,(gmin+gmax)/2+0.35);
    const fl=Math.round((st.wallH-0.2)/2.85);const dl=Math.hypot(o.balc[0],o.balc[1]),dx=o.balc[0]/dl,dy=o.balc[1]/dl;
    for(let i=0;i<n;i++){const j=(i+1)%n;const ax=P[2*i],ay=P[2*i+1],bx=P[2*j],by=P[2*j+1];const L=Math.hypot(bx-ax,by-ay);if(L<7)continue;const ux=(bx-ax)/L,uy=(by-ay)/L;let nx=uy,ny=-ux;const mx=(ax+bx)/2,my=(ay+by)/2;if(pip(P,n,mx+nx*0.6,my+ny*0.6)){nx=-nx;ny=-ny}
      if(nx*dx+ny*dy<0.45)continue;const cnt=Math.max(1,Math.floor((L-2)/6.2));const step=L/cnt;const rot=-Math.atan2(uy,ux);
      for(let c=0;c<cnt;c++){const t=step*(c+0.5);const cx=ax+ux*t+nx*0.7,cy=ay+uy*t+ny*0.7;
        for(let f=1;f<fl;f++){const y=f0+f*2.85-0.1;const W=3.2,Dp=1.4;
          const sl=new THREE.Mesh(new THREE.BoxGeometry(W,0.16,Dp),slab);sl.position.set(cx,y,cy);sl.rotation.y=rot;g.add(sl);
          const fp=new THREE.Mesh(new THREE.BoxGeometry(W,0.95,0.05),pan);fp.position.set(cx+nx*0.68,y+0.55,cy+ny*0.68);fp.rotation.y=rot;g.add(fp);
          for(const sd of [-1,1]){const sp=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.95,Dp),pan);sp.position.set(cx+ux*sd*W/2,y+0.55,cy+uy*sd*W/2);sp.rotation.y=rot;g.add(sp)}
          const hr=new THREE.Mesh(new THREE.BoxGeometry(W+0.04,0.05,0.07),rail);hr.position.set(cx+nx*0.68,y+1.05,cy+ny*0.68);hr.rotation.y=rot;g.add(hr)}}}}
  return g}
// ---------- gardens by the houses: clipped hedges along the road, apple trees and lilacs in the yard, now and then a flagpole with a pennant ----------
// instanced per 400 m chunk so that only nearby gardens are drawn
const GARDEN_CH=[];
function addGardens(){const CHS=700;const chunks=new Map();const ch=(x,y)=>{const k=Math.floor(x/CHS)+','+Math.floor(y/CHS);let c=chunks.get(k);if(!c){c={x:(Math.floor(x/CHS)+0.5)*CHS,y:(Math.floor(y/CHS)+0.5)*CHS,hedge:[],trunk:[],crown:[],lilac:[],pole:[],pen:[]};chunks.set(k,c)}return c};
  const free=(x,y,r)=>!buildingAt(x,y,r)&&groundAt(x,y)>0.6&&!onPier(x,y)&&!(nearRoad(x,y,r+3,null)&&nearRoad(x,y,r+3,null).d<r);
  for(const b of BLD){if(b.area<40||b.area>280)continue;const st=styleOf(b);if(st.kind!=='house')continue;if(inGarden(b.cx,b.cy,6)||Math.hypot(b.cx-1205,b.cy+735)<70)continue;
    const c0=covAt(b.cx,b.cy);const town=c0===C_RES||c0===C_GRASS||c0===C_PAVED;const rx=mulberry32(b.seed+911);const nr=nearRoad(b.cx,b.cy,45,DRIVEF);const C=ch(b.cx,b.cy);const half=Math.sqrt(b.area)/2;
    let ax=0,ay=1;if(nr){ax=b.cx-nr.x;ay=b.cy-nr.y;const l=Math.hypot(ax,ay)||1;ax/=l;ay/=l}// away from the road
    // clipped hedge along the road frontage, with a gap for the gate
    if(nr&&town&&rx()<0.5&&nr.dc>half+4){const ux=Math.cos(nr.a),uy=Math.sin(nr.a);const off=nr.rd.hw+1.5;const L=4+rx()*5,h=1.1+rx()*0.6;
      for(const sd of [-1,1]){const cc=1.3+L/2;const x=nr.x+ax*off+ux*sd*cc,y=nr.y+ay*off+uy*sd*cc;let ok=true;for(const t of [-L/2,0,L/2]){if(!free(x+ux*t,y+uy*t,0.7)){ok=false;break}}if(ok)C.hedge.push([x,y,-nr.a,L,h,0.8])}}
    // fruit trees and a lilac in the yard
    const nt=town?(rx()<0.55?1+(rx()<0.4?1:0):0):(rx()<0.2?1:0);
    for(let k=0;k<nt;k++){for(let tries=0;tries<6;tries++){const a=Math.atan2(ay,ax)+(rx()-0.5)*2.4;const d=half+3+rx()*6;const x=b.cx+Math.cos(a)*d,y=b.cy+Math.sin(a)*d;if(!free(x,y,1.6))continue;const sc=0.8+rx()*0.5;C.trunk.push([x,y,sc]);C.crown.push([x+(rx()-0.5)*0.4,y+(rx()-0.5)*0.4,sc,0]);C.crown.push([x+(rx()-0.5)*0.9,y+(rx()-0.5)*0.9,sc*0.75,1]);break}}
    if(town&&rx()<0.35){for(let tries=0;tries<5;tries++){const a=rx()*TAU;const d=half+1.8+rx()*2;const x=b.cx+Math.cos(a)*d,y=b.cy+Math.sin(a)*d;if(!free(x,y,1.2))continue;C.lilac.push([x,y,0.8+rx()*0.5]);break}}
    // a flagpole with a long blue and yellow pennant
    if(rx()<(town?0.12:0.18)){for(let tries=0;tries<5;tries++){const a=Math.atan2(ay,ax)+(rx()-0.5)*1.6;const d=half+4+rx()*5;const x=b.cx+Math.cos(a)*d,y=b.cy+Math.sin(a)*d;if(!free(x,y,0.6))continue;C.pole.push([x,y]);C.pen.push([x,y,rx()*TAU]);break}}}
  const unit=new THREE.BoxGeometry(1,1,1),trunkG=new THREE.CylinderGeometry(0.5,0.7,1,6),crownG=new THREE.IcosahedronGeometry(1,1),poleG=new THREE.CylinderGeometry(0.04,0.06,1,6);
  const penG=new THREE.BufferGeometry();{const P=[];const N=12;for(let i=0;i<N;i++){const t0=i/N,t1=(i+1)/N;const x0=t0*3.2,x1=t1*3.2,a0=-0.18*t0,a1=-0.18*t1,b0=-0.32+0.14*t0,b1=-0.32+0.14*t1;P.push(x0,a0,0,x1,a1,0,x1,b1,0,x0,a0,0,x1,b1,0,x0,b0,0)}penG.setAttribute('position',new THREE.Float32BufferAttribute(P,3));penG.computeVertexNormals()}
  const Mh=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.95}),Mt=new THREE.MeshStandardMaterial({color:0x5a4a3c,roughness:1}),Mc=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.9}),Mp=new THREE.MeshStandardMaterial({color:0xf4f4f0,roughness:0.5}),Mpen=new THREE.MeshStandardMaterial({color:0x1f5aa8,roughness:0.7,side:THREE.DoubleSide});
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),sv=new THREE.Vector3(),pv=new THREE.Vector3(),e=new THREE.Euler(),col=new THREE.Color();
  const inst=(geo,mat,list,fn,colFn)=>{if(!list.length)return null;const im=new THREE.InstancedMesh(geo,mat,list.length);list.forEach((it,i)=>{fn(it);m4.compose(pv,q,sv);im.setMatrixAt(i,m4);if(colFn){colFn(it,i);im.setColorAt(i,col)}});im.castShadow=true;im.receiveShadow=true;im.computeBoundingSphere();return im};
  for(const C of chunks.values()){const g=new THREE.Group();const add=o=>{if(o)g.add(o)};
    add(inst(unit,Mh,C.hedge,([x,y,a,L,h,w])=>{pv.set(x,groundAt(x,y)+h/2-0.05,y);q.setFromEuler(e.set(0,a,0));sv.set(L,h,w)},(it,i)=>col.setRGB(0.03+hash2(i,1,2)*0.015,0.085+hash2(i,2,2)*0.03,0.018)));
    appleInst(C.trunk,add);
    add(inst(crownG,Mc,C.lilac,([x,y,sc])=>{pv.set(x,groundAt(x,y)+1.3*sc,y);q.setFromEuler(e.set(0,x,0));sv.set(1.3*sc,1.5*sc,1.3*sc)},(it,i)=>{const h=hash2(i,8,3);col.setRGB(0.06+h*0.02,0.13+h*0.04,0.04)}));
    add(inst(poleG,Mp,C.pole,([x,y])=>{pv.set(x,groundAt(x,y)+4,y);q.identity();sv.set(1,8,1)}));
    Mpen.side=THREE.DoubleSide;waveMat58(Mpen,3.2);add(inst(penG,Mpen,C.pen,([x,y,a])=>{pv.set(x,groundAt(x,y)+7.95,y);q.setFromEuler(e.set(0,a,0));sv.set(1,1,1)}));
    g.position.set(0,0,0);scene.add(g);GARDEN_CH.push({x:C.x,y:C.y,g})}}
function updateGardens(){for(const c of GARDEN_CH){const v=Math.hypot(c.x-P.x,c.y-P.y)<(GFX.high?950:750);if(c.g.visible!==v)c.g.visible=v}}
// ---------- an old wooden two-masted ship (a galeas) at anchor: tarred hull, varnished rail, furled tan sails, rigging ----------
const SHIP={g:null,x:0,y:0,a:0};const SHIP_OBST=[];
function makeWoodenShip(x,y,a){const g=new THREE.Group();const tar=mat(0x2a1f18,{roughness:0.7}),varn=mat(0x9a6a3e,{roughness:0.45}),plank=mat(0xb8a07a,{roughness:0.85}),wood=mat(0x7a5a3a,{roughness:0.7}),canvas=mat(0xd2c2a0,{roughness:0.95}),white=mat(0xece6da,{roughness:0.6}),rope=new THREE.LineBasicMaterial({color:0x2a2622});
  const P=[[12.5,0],[9,3.1,3,3.25],[-8.5,3.1],[-11.6,2.6,-12.2,0],[-11.6,-2.6,-8.5,-3.1],[3,-3.25],[9,-3.1,12.5,0]];
  const hull=hullGeo(P,3.3,0.1);hull.translate(0,-1.9,0);const hm=new THREE.Mesh(hull,tar);hm.castShadow=true;hm.receiveShadow=true;g.add(hm);
  const wl=hullGeo(P,0.18,0);wl.scale(1.01,1,1.02);wl.translate(0,-0.15,0);g.add(new THREE.Mesh(wl,white));
  const rail=hullGeo(P,0.22,0);rail.scale(1.015,1,1.03);rail.translate(0,1.25,0);g.add(new THREE.Mesh(rail,varn));
  const strake=hullGeo(P,0.16,0);strake.scale(1.012,1,1.025);strake.translate(0,0.55,0);g.add(new THREE.Mesh(strake,varn));
  const deck=hullGeo(P,0.06,0);deck.scale(0.96,1,0.93);deck.translate(0,1.3,0);g.add(new THREE.Mesh(deck,plank));
  // deckhouse aft, hatch amidships, wheel
  g.add(bx(4.2,1.1,2.6,varn,-6.5,1.9,0));g.add(bx(4.4,0.1,2.8,white,-6.5,2.5,0));for(const z of [-1.31,1.31])for(const xx of [-7.8,-6.5,-5.2])g.add(bx(0.5,0.4,0.04,M_GLASS,xx,2.0,z));
  g.add(bx(2.6,0.5,2.0,varn,1.5,1.6,0));g.add(bx(0.12,1.0,0.12,wood,-9.6,1.8,0));const wh=new THREE.Mesh(new THREE.TorusGeometry(0.45,0.04,6,16),varn);wh.position.set(-9.5,2.4,0);wh.rotation.y=Math.PI/2;g.add(wh);
  // masts, booms with furled sails, gaffs, bowsprit
  const mast=(mx,h,boom,gaff)=>{const m=cyl(0.1,0.2,h,wood,mx,1.3+h/2,0,10);g.add(m);g.add(cyl(0.12,0.12,0.4,white,mx,1.3+h-0.2,0,8));
    const b=cyl(0.09,0.11,boom,wood,mx-boom/2,2.9,0,8);b.rotation.z=Math.PI/2;g.add(b);const sl=cyl(0.28,0.22,boom*0.95,canvas,mx-boom/2,3.2,0,10);sl.rotation.z=Math.PI/2;g.add(sl);
    const gf=cyl(0.07,0.09,gaff,wood,mx-gaff/2*0.85,3.6+gaff*0.3,0,8);gf.rotation.z=Math.PI/2+0.55;g.add(gf);return [mx,1.3+h]};
  const fm=mast(5.2,16,6.5,5),mm=mast(-1.6,19,9,6.5);
  const bs=cyl(0.1,0.18,7,wood,15.2,2.3,0,8);bs.rotation.z=Math.PI/2+0.14;g.add(bs);const jib=cyl(0.22,0.18,5.5,canvas,14.5,2.75,0,8);jib.rotation.z=Math.PI/2+0.14;g.add(jib);
  // standing rigging
  const L=[];const ln=(a,b)=>{L.push(...a,...b)};for(const [mx,top] of [fm,mm])for(const z of [-1,1])for(const dx of [-1.2,0,1.2])ln([mx,top-1,0],[mx+dx,1.5,z*3.05]);
  ln([fm[0],fm[1],0],[18.5,1.9,0]);ln([fm[0],fm[1]-0.5,0],[12.4,1.6,0]);ln([mm[0],mm[1],0],[fm[0],fm[1]-0.3,0]);ln([mm[0],mm[1],0],[-12,1.6,0]);
  const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(L,3));g.add(new THREE.LineSegments(lg,rope));
  // anchor chain from the bow, and a name board
  const ch=cyl(0.05,0.05,4.5,mat(0x3a2e26,{roughness:0.9,metalness:0.4}),13.2,-0.6,0.9,6);ch.rotation.z=0.75;g.add(ch);
  {const c=document.createElement('canvas');c.width=256;c.height=48;const q=c.getContext('2d');q.fillStyle='#1c1814';q.fillRect(0,0,256,48);q.fillStyle='#e6d6a8';q.font='bold 34px Georgia,serif';q.textAlign='center';q.textBaseline='middle';q.fillText('HOPPET',128,26);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const nm=new THREE.MeshStandardMaterial({map:t,roughness:0.6});
    for(const z of [-1,1]){const pl=new THREE.Mesh(new THREE.PlaneGeometry(2.4,0.45),nm);pl.position.set(9.2,0.95,z*3.17);pl.rotation.y=z>0?-0.25:Math.PI+0.25;g.add(pl)}
    const st=new THREE.Mesh(new THREE.PlaneGeometry(2.4,0.45),nm);st.position.set(-12.25,0.95,0);st.rotation.y=-Math.PI/2;g.add(st)}
  // rope ladders over the side amidships, so you can climb up from the water
  for(const z of [-1,1]){for(let k=0;k<6;k++)g.add(bx(0.5,0.05,0.06,wood,0.2,1.15-k*0.32,z*3.28));for(const dx of [-0.24,0.24])g.add(cyl(0.02,0.02,1.9,mat(0x8a7a5a,{roughness:0.95}),0.2+dx,0.4,z*3.29,5))}
  const rest=new THREE.Group();const lines=[];g.children.forEach(o=>{if(o.isLineSegments)lines.push(o)});lines.forEach(o=>g.remove(o));
  const merged=mergeStatic(g);rest.add(merged);lines.forEach(o=>rest.add(o));rest.position.set(x,0,y);rest.rotation.y=-a;scene.add(rest);SHIP.g=rest;SHIP.x=x;SHIP.y=y;SHIP.a=a;SHIP_OBST.push({x,y,a,L:12.8,W:3.4})}
function inShip(x,y,m){for(const o of SHIP_OBST){const dx=x-o.x,dy=y-o.y,c=Math.cos(o.a),s=Math.sin(o.a);const u=dx*c+dy*s,v=-dx*s+dy*c;const L=o.L+(m||0),W=o.W+(m||0);if((u*u)/(L*L)+(v*v)/(W*W)<1)return true}return false}
// ---------- the cemetery: rows of headstones on the lawn between the gravel paths, each with a planted bed; a few with flowers ----------
function makeCemetery(CM){const old=!!CM.cholera;const [sx,sy]=CM.seed;const rx=mulberry32(1658+Math.round(sx));const spots=[];
  // the area to look for trees in: the traced outline, or a circle round the cholera stones
  const inside=old?(x,y)=>Math.hypot(x-sx,y-sy)<CM.r+2:(x,y)=>CM.polys.some(p=>pipA(p,x,y));let bx0=sx-(CM.r||0)-4,bx1=sx+(CM.r||0)+4,by0=sy-(CM.r||0)-4,by1=sy+(CM.r||0)+4;
  if(!old)for(const p of CM.polys)for(const [x,y] of p){bx0=Math.min(bx0,x);bx1=Math.max(bx1,x);by0=Math.min(by0,y);by1=Math.max(by1,y)}
  const trees=[];for(let i=Math.floor(bx0/TS);i<=Math.floor(bx1/TS);i++)for(let j=Math.floor(by0/TS);j<=Math.floor(by1/TS);j++)for(const t of placeTrees(i,j))if(inside(t.x,t.y))trees.push(t);
  const ok=(x,y,tc)=>{if(groundAt(x,y)<0.5||buildingAt(x,y,1.4))return false;const nr=nearRoad(x,y,4,null);if(nr&&nr.d<1.1)return false;return !trees.some(t=>Math.hypot(t.x-x,t.y-y)<tc)};
  if(old){for(let k=0;k<400&&spots.length<CM.n;k++){const a=rx()*TAU,r=Math.sqrt(rx())*CM.r;const x=sx+Math.cos(a)*r,y=sy+Math.sin(a)*r;if(!ok(x,y,1.3)||spots.some(o=>Math.hypot(o.x-x,o.y-y)<2.3))continue;spots.push({x,y,th:CM.ang+(rx()-0.5)*0.7,st:'old',r:rx(),r2:rx(),r3:rx()})}}
  for(const Z of CM.zones||[]){const th=Z.ang,ca=Math.cos(th),sa=Math.sin(th);
    if(Z.scatter){let zx0=1e9,zx1=-1e9,zy0=1e9,zy1=-1e9;for(const [x,y] of Z.poly){zx0=Math.min(zx0,x);zx1=Math.max(zx1,x);zy0=Math.min(zy0,y);zy1=Math.max(zy1,y)}let n=0;
      for(let k=0;k<Z.scatter*40&&n<Z.scatter;k++){const x=zx0+rx()*(zx1-zx0),y=zy0+rx()*(zy1-zy0);if(!pipA(Z.poly,x,y)||!ok(x,y,1.4)||spots.some(o=>Math.hypot(o.x-x,o.y-y)<Z.sp))continue;spots.push({x,y,th:th+(rx()-0.5)*0.25,st:Z.st,r:rx(),r2:rx(),r3:rx()});n++}continue}
    let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(const [x,y] of Z.poly){const u=x*ca+y*sa,v=-x*sa+y*ca;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}
    const half=Z.st==='kerb'?1.1:0.75;
    for(let v=v0+half+0.3;v<v1-half;v+=Z.dv)for(let u=u0+Z.du/2;u<u1;u+=Z.du){const x=u*ca-v*sa,y=u*sa+v*ca;if(!pipA(Z.poly,x,y)||!pipA(Z.poly,x+sa*half,y-ca*half)||!pipA(Z.poly,x-sa*half,y+ca*half))continue;if(rx()>Z.keep||!ok(x,y,Z.st==='kerb'?1.8:1.4))continue;spots.push({x,y,th,st:Z.st,r:rx(),r2:rx(),r3:rx()})}}
  // headstone shapes: rounded top, low wide slab, cross, pointed old stone
  const ext=(sh,d)=>{const g=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false,curveSegments:6});g.translate(0,0,-d/2);return g};
  const shA=new THREE.Shape();shA.moveTo(-0.25,0);shA.lineTo(0.25,0);shA.lineTo(0.25,0.5);shA.absarc(0,0.5,0.25,0,Math.PI,false);shA.lineTo(-0.25,0);
  const shC=new THREE.Shape();[[-0.04,0],[0.04,0],[0.04,0.56],[0.2,0.56],[0.2,0.64],[0.04,0.64],[0.04,0.8],[-0.04,0.8],[-0.04,0.64],[-0.2,0.64],[-0.2,0.56],[-0.04,0.56]].forEach((p,i)=>i?shC.lineTo(p[0],p[1]):shC.moveTo(p[0],p[1]));
  const shD=new THREE.Shape();shD.moveTo(-0.22,0);shD.lineTo(0.22,0);shD.lineTo(0.22,0.75);shD.lineTo(0,0.98);shD.lineTo(-0.22,0.75);shD.lineTo(-0.22,0);
  const geos=[ext(shA,0.13),new THREE.BoxGeometry(0.85,0.42,0.17).translate(0,0.21,0),ext(shC,0.07),ext(shD,0.14)];
  const stoneM=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.55,metalness:0.05});const bedM=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.95});const flM=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.8});
  const kinds=spots.map(s=>s.st==='old'?(s.r<0.6?2:s.r<0.85?3:0):s.st==='kerb'?(s.r<0.6?0:s.r<0.85?1:s.r<0.93?2:3):(s.r<0.5?0:s.r<0.85?1:s.r<0.93?2:3));const cnt=[0,0,0,0];kinds.forEach(k=>cnt[k]++);
  const IM=geos.map((g,i)=>{const m=new THREE.InstancedMesh(g,stoneM,Math.max(1,cnt[i]));m.castShadow=true;m.receiveShadow=true;m.count=0;return m});
  const nK=spots.filter(s=>s.st==='kerb').length,nB=spots.filter(s=>s.st!=='old').length;
  const kerb=new THREE.InstancedMesh(new THREE.BoxGeometry(1.35,0.14,2.25),bedM,Math.max(1,nK));kerb.receiveShadow=true;kerb.count=0;
  const bed=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),bedM,Math.max(1,nB));bed.receiveShadow=true;bed.count=0;
  const fl=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.1,0),flM,Math.max(1,nB*2));fl.count=0;
  const MOSS=[[0.36,0.38,0.3],[0.42,0.42,0.37],[0.3,0.31,0.27],[0.46,0.44,0.38],[0.33,0.36,0.29]],STONE=[[0.55,0.55,0.55],[0.42,0.42,0.44],[0.12,0.12,0.13],[0.62,0.5,0.46],[0.7,0.68,0.64],[0.32,0.3,0.3]],GRAV=[[0.34,0.31,0.26],[0.27,0.25,0.21],[0.07,0.14,0.04]],BED=[[0.22,0.16,0.11],[0.24,0.34,0.15],[0.6,0.58,0.54]],FL=[[0.85,0.12,0.12],[0.95,0.85,0.2],[0.95,0.95,0.92],[0.9,0.45,0.6],[0.55,0.3,0.75]];
  const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),Sc=new THREE.Vector3(),C=new THREE.Color(),E=new THREE.Euler();
  spots.forEach((s,i)=>{const k=kinds[i],th=s.th,ca=Math.cos(th),sa=Math.sin(th);const g=groundAt(s.x,s.y);const o=s.st==='old',kb=s.st==='kerb';
    // the stone stands at the head of the plot, the bed (or a kerbed gravel plot) in front of it
    const off=kb?1.0:0.7;const hx=s.x+sa*off,hy=s.y-ca*off;const lean=o?(s.r3-0.5)*0.45:k===3?(s.r3-0.5)*0.16:(s.r3-0.5)*0.04;E.set(lean,-th,o?(s.r2-0.75)*0.3:0,'YXZ');Q.setFromEuler(E);const sc=(kb?0.95:0.85)+s.r2*0.35;Sc.set(sc,sc*(k===1?1:0.9+s.r3*0.3),sc);V.set(hx,groundAt(hx,hy)-0.04,hy);M4.compose(V,Q,Sc);
    const m=IM[k];m.setMatrixAt(m.count,M4);const sc2=o?(k===2?[0.11,0.09,0.08]:MOSS[Math.floor(s.r3*MOSS.length)]):k===2?(s.r3<0.5?[0.12,0.11,0.1]:[0.93,0.92,0.9]):STONE[Math.floor(s.r3*STONE.length)];C.setRGB(sc2[0],sc2[1],sc2[2]);m.setColorAt(m.count,C);m.count++;if(o)return;
    E.set(0,-th,0);Q.setFromEuler(E);
    if(kb){V.set(s.x-sa*0.05,g-0.02,s.y+ca*0.05);Sc.set(1,1,1);M4.compose(V,Q,Sc);kerb.setMatrixAt(kerb.count,M4);const kc=0.2+s.r3*0.12;C.setRGB(kc,kc,kc*0.96);kerb.setColorAt(kerb.count,C);kerb.count++;
      V.set(s.x-sa*0.05,g+0.005,s.y+ca*0.05);Sc.set(1.15,0.13,2.05);M4.compose(V,Q,Sc);bed.setMatrixAt(bed.count,M4);const b=GRAV[s.r2<0.55?0:s.r2<0.8?1:2];C.setRGB(b[0],b[1],b[2]);bed.setColorAt(bed.count,C);bed.count++}
    else{V.set(s.x-sa*0.1,g,s.y+ca*0.1);Sc.set(0.8,0.08,1.35);M4.compose(V,Q,Sc);bed.setMatrixAt(bed.count,M4);const b=BED[s.r2<0.45?0:s.r2<0.75?1:2];C.setRGB(b[0],b[1],b[2]);bed.setColorAt(bed.count,C);bed.count++}
    if(s.r2<0.45)for(let f=0;f<2;f++){const fx=hx-sa*(0.3+f*0.2)+ca*(f?0.18:-0.15),fy=hy+ca*(0.3+f*0.2)+sa*(f?0.18:-0.15);V.set(fx,g+0.12,fy);Sc.set(1,0.7,1);M4.compose(V,Q,Sc);fl.setMatrixAt(fl.count,M4);const c=FL[Math.floor(((s.r3*7+f*0.37)%1)*FL.length)];C.setRGB(c[0],c[1],c[2]);fl.setColorAt(fl.count,C);fl.count++}});
  // low stone walls along the road and clipped hedges round the churchyard blocks
  const segs=[];for(const W of CM.walls||[])for(let i=0;i+1<W.pts.length;i++)segs.push([W.pts[i],W.pts[i+1],W]);
  const wall=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.9}),Math.max(1,segs.length));wall.castShadow=true;wall.receiveShadow=true;wall.count=0;
  for(const [a,b,W] of segs){const L=Math.hypot(b[0]-a[0],b[1]-a[1]);const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;const g=Math.min(groundAt(a[0],a[1]),groundAt(b[0],b[1]),groundAt(mx,my));E.set(0,-Math.atan2(b[1]-a[1],b[0]-a[0]),0);Q.setFromEuler(E);V.set(mx,g+W.h/2-0.1,my);Sc.set(L+W.w,W.h+0.2,W.w);M4.compose(V,Q,Sc);wall.setMatrixAt(wall.count,M4);C.setHex(W.col);wall.setColorAt(wall.count,C);wall.count++}
  const grp=new THREE.Group();for(const m of [...IM,kerb,bed,fl,wall]){if(m.instanceColor)m.instanceColor.needsUpdate=true;m.instanceMatrix.needsUpdate=true;m.frustumCulled=false;grp.add(m)}scene.add(grp);CM.g=grp;CM.graves=spots.length;if(old)grp.add(choleraStone(sx,sy,CM.ang));
  let cx=0,cy=0;for(const s of spots){cx+=s.x;cy+=s.y}if(spots.length){cx/=spots.length;cy/=spots.length}else{cx=sx;cy=sy}CM.cx=cx;CM.cy=cy}
// a rough memorial stone with a small iron plate, in the middle of the cholera graves
function choleraStone(x,y,th){const g=new THREE.Group();const rk=new THREE.Mesh(new THREE.DodecahedronGeometry(0.6,1),mat(0x6e6c64,{roughness:0.95}));rk.scale.set(1.15,1.05,0.6);rk.position.y=0.45;rk.castShadow=true;g.add(rk);
  const cv=document.createElement('canvas');cv.width=256;cv.height=128;const c=cv.getContext('2d');c.fillStyle='#2a2622';c.fillRect(0,0,256,128);c.strokeStyle='#7a6a52';c.lineWidth=5;c.strokeRect(6,6,244,116);c.fillStyle='#c8b48a';c.textAlign='center';c.font='bold 26px Georgia,serif';c.fillText('HÄR VILA',128,44);c.font='bold 22px Georgia,serif';c.fillText('KOLERANS',128,76);c.fillText('OFFER',128,104);
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;const pl=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.25),new THREE.MeshStandardMaterial({map:t,roughness:0.6,metalness:0.4}));pl.position.set(0,0.62,0.37);pl.rotation.x=-0.12;g.add(pl);
  g.position.set(x,groundAt(x,y)-0.1,y);g.rotation.y=-th-Math.PI/2;return g}
function cough(){if(!AC)return;const t0=AC.currentTime;for(let i=0;i<3;i++){const t=t0+i*0.3+Math.random()*0.05,amp=i?0.32:0.45;const n=AC.createBufferSource();n.buffer=noiseBuf;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.setValueAtTime(1100,t);bp.frequency.exponentialRampToValueAtTime(420,t+0.2);bp.Q.value=0.9;const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+0.015);g.gain.exponentialRampToValueAtTime(0.0001,t+0.24);n.connect(bp);bp.connect(g);g.connect(master);n.start(t,Math.random()*0.5);n.stop(t+0.3);
    const o=AC.createOscillator(),og=AC.createGain(),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=600;o.type='sawtooth';o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(95,t+0.18);og.gain.setValueAtTime(0.0001,t);og.gain.exponentialRampToValueAtTime(amp*0.35,t+0.02);og.gain.exponentialRampToValueAtTime(0.0001,t+0.2);o.connect(lp);lp.connect(og);og.connect(master);o.start(t);o.stop(t+0.25)}}
let coughT=2;
function updateCemetery(dt){for(const CM of CEMS){if(!CM.g)continue;const d=Math.hypot(P.x-CM.cx,P.y-CM.cy);const v=d<(CM.cholera?300:GFX.high?900:650);if(CM.g.visible!==v)CM.g.visible=v;
    // the cholera ground: you start to cough as soon as you come in among the stones
    if(CM.cholera&&d<26&&P.mode!=='car'&&P.mode!=='boat'){coughT-=dt||0;if(!S.choleraSeen){S.choleraSeen=true;toast(tr('Kolerakyrkogården','The cholera cemetery'),tr('Några mossiga stenar bland träden. Det river i halsen.','A few mossy stones among the trees. Your throat starts to itch.'),'#c8b48a')}
      if(coughT<=0){cough();coughT=(d<14?2.5:4.5)+Math.random()*3;if(karl)karl.userData.cough=0.9}}}}
// ---------- a Russian diesel submarine run aground at x 2233, y -3259: bow up, a list to port, hatch open behind the sail ----------
const SUB={g:null,x:0,y:0,a:0,pitch:0.045,L:31};
function subR(u){const P=[[-31,0.25],[-27,1.5],[-20,2.55],[-10,2.8],[12,2.8],[22,2.6],[27.5,2.0],[30.2,1.1],[31,0.2]];if(u<=P[0][0]||u>=P[P.length-1][0])return 0;for(let i=1;i<P.length;i++)if(u<=P[i][0]){const t=(u-P[i-1][0])/(P[i][0]-P[i-1][0]);return P[i-1][1]+(P[i][1]-P[i-1][1])*t}return 0}
function makeSubmarine(x0,y0){// pick the heading that keeps the whole hull in the deepest water
  let best=0,bs=-1e9;for(let k=0;k<36;k++){const a=k/36*Math.PI;let mn=1e9;for(let t=-34;t<=34;t+=4)mn=Math.min(mn,-groundAt(x0+Math.cos(a)*t,y0+Math.sin(a)*t));if(mn>bs){bs=mn;best=a}}
  const a=best;const g=new THREE.Group();const hullM=mat(0x23272a,{roughness:0.72,metalness:0.15}),deckM=mat(0x2c2c2a,{roughness:0.9}),rust=mat(0x5a3a26,{roughness:0.95}),red=mat(0x7a2a22,{roughness:0.8}),wht=mat(0xe6e4dc,{roughness:0.7});
  const prof=[];for(let u=-31;u<=31.01;u+=1)prof.push(new THREE.Vector2(Math.max(0.001,subR(u)),u));const hg=new THREE.LatheGeometry(prof,28);hg.rotateZ(-Math.PI/2);const hull=new THREE.Mesh(hg,hullM);hull.position.y=-1.6;g.add(hull);
  // red antifouling showing where the bow lifts out, and rust streaks
  const bot=new THREE.Mesh(hg.clone(),red);bot.scale.set(1.002,0.6,1.002);bot.position.y=-2.75;g.add(bot);
  for(let i=0;i<9;i++){const r=bx(0.25+0.3*(i%3),1.1,0.02,rust,-20+i*5.3,-0.2,2.82*(i%2?1:-1));r.rotation.z=0.05*(i%3-1);g.add(r)}
  // the flat deck casing along the top, with limber holes, and the hatch behind the sail
  g.add(bx(50,0.42,2.3,deckM,-1,1.25,0));for(let i=0;i<40;i++)for(const z of [-1,1])g.add(bx(0.35,0.12,0.02,mat(0x0e0f10),-24+i*1.2,1.12,z*1.16));
  const hatch=cyl(0.42,0.42,0.18,hullM,-2,1.55,0,16);g.add(hatch);g.add(cyl(0.34,0.34,0.02,mat(0x050505),-2,1.645,0,16));const lid=cyl(0.44,0.44,0.06,hullM,-2.45,2.0,0,16);lid.rotation.z=1.2;g.add(lid);
  // the sail (conning tower): streamlined, bridge rail, periscopes and masts, number and a tattered naval ensign
  const sail=new THREE.Group();const sb=bx(7.5,3.9,2.1,hullM,0,0,0);sail.add(sb);const sf=cyl(1.05,1.05,3.9,hullM,3.75,0,0,16);sf.scale.set(1.2,1,1);sail.add(sf);const sr=cyl(1.05,0.6,3.9,hullM,-3.75,0,0,16);sr.scale.set(1.6,1,1);sail.add(sr);
  sail.add(bx(8.6,0.08,2.3,deckM,0.2,1.96,0));for(const [px,h] of [[1.2,2.6],[0.2,3.3],[-1,2.2],[-2.2,1.6]])sail.add(cyl(0.11,0.13,h,hullM,px,1.95+h/2,0,8));sail.add(bx(0.8,0.5,0.35,hullM,0.2,3.6,0));
  sail.position.set(6,3.4,0);g.add(sail);
  {const c=document.createElement('canvas');c.width=256;c.height=128;const q=c.getContext('2d');q.clearRect(0,0,256,128);q.fillStyle='#e6e4dc';q.font='bold 96px Arial,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('194',128,68);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
    const nm=new THREE.MeshStandardMaterial({map:t,transparent:true,alphaTest:0.4,roughness:0.7});for(const z of [-1,1]){const pl=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.2),nm);pl.position.set(6.4,4.0,z*1.07);pl.rotation.y=z>0?0:Math.PI;g.add(pl)}}
  {const c=document.createElement('canvas');c.width=96;c.height=64;const q=c.getContext('2d');q.fillStyle='#f2f0ea';q.fillRect(0,0,96,64);q.strokeStyle='#1f4fa0';q.lineWidth=10;q.beginPath();q.moveTo(0,0);q.lineTo(96,64);q.moveTo(96,0);q.lineTo(0,64);q.stroke();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
    const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.2,0.8,6,1),new THREE.MeshStandardMaterial({map:t,side:THREE.DoubleSide,roughness:0.9}));const pp=fl.geometry.attributes.position;for(let i=0;i<pp.count;i++)pp.setZ(i,Math.sin(pp.getX(i)*4)*0.08);fl.geometry.computeVertexNormals();fl.position.set(1.85,8.75,0);g.add(fl);g.add(cyl(0.025,0.025,1.4,wht,1.2,8.6,0,6))}
  // diving planes and the rudder
  for(const z of [-1,1]){g.add(bx(2.2,0.12,1.6,hullM,24,-0.6,z*3.2));g.add(bx(2.6,0.12,1.8,hullM,-27,-1.4,z*2.0))}g.add(bx(2.2,2.6,0.14,hullM,-29.5,-0.4,0));
  const pitch=SUB.pitch,roll=0.07;g.rotation.order='YXZ';g.rotation.set(roll,-a,pitch);g.position.set(x0,0.15,y0);scene.add(g);g.updateMatrixWorld(true);
  const merged=mergeStatic(g);merged.position.set(x0,0.15,y0);merged.rotation.copy(g.rotation);scene.remove(g);scene.add(merged);
  SUB.g=merged;SUB.x=x0;SUB.y=y0;SUB.a=a;SHIP_OBST.push({x:x0,y:y0,a,L:31.5,W:3.3});
  const c=Math.cos(a),s=Math.sin(a);POIS.push({kind:'sub',name:tx(['Ubåten','The submarine']),x:x0-2*c,y:y0-2*s,r:1.8})}
// walking on the submarine: the deck casing, the rounded hull beside it, and the sail as a wall
function subDeckAt(x,y){if(!SUB.g)return null;const dx=x-SUB.x,dy=y-SUB.y;if(Math.abs(dx)>34||Math.abs(dy)>34)return null;const c=Math.cos(SUB.a),s=Math.sin(SUB.a);const u=dx*c+dy*s,v=-dx*s+dy*c;const r=subR(u);if(Math.abs(v)>=r)return null;
  const lift=0.15+u*SUB.pitch;if(u>-26&&u<24&&Math.abs(v)<1.15){if(u>1.6&&u<10.6)return 9;return 1.46+lift}const h=-1.6+Math.sqrt(r*r-v*v)+lift;return h>-0.4?h:null}
// the deck can be walked on: swim up to the side and climb over the rail (rope ladders hang amidships on both sides)
function shipDeckAt(x,y){if(!SHIP.g)return null;const dx=x-SHIP.x,dy=y-SHIP.y;if(Math.abs(dx)>16||Math.abs(dy)>16)return null;const c=Math.cos(SHIP.a),s=Math.sin(SHIP.a);const u=dx*c+dy*s,v=-dx*s+dy*c;
  if((u*u)/(12.0*12.0)+(v*v)/(3.05*3.05)>=1)return null;if(u>-8.6&&u<-4.4&&Math.abs(v)<1.3)return 2.56;if(u>0.2&&u<2.8&&Math.abs(v)<1.0)return 1.86;return 1.36}
// a pirate's chest hidden on the foredeck, 150 kr in old coins and notes, once
const TREASURE={g:null,lid:null,open:false,t:0};
function makeTreasure(){if(!SHIP.g)return;const g=new THREE.Group();const oak=mat(0x5a3a1e,{roughness:0.8}),iron=mat(0x2a2a2c,{roughness:0.5,metalness:0.6}),brass=mat(0xc89a3a,{roughness:0.35,metalness:0.8});
  g.add(bx(0.9,0.42,0.56,oak,0,0.21,0));for(const x of [-0.36,0,0.36])g.add(bx(0.05,0.44,0.58,iron,x,0.21,0));
  const lid=new THREE.Group();const lg=new THREE.CylinderGeometry(0.28,0.28,0.9,14,1,false,0,Math.PI);lg.rotateZ(Math.PI/2);lg.rotateX(Math.PI/2);lg.scale(1,0.55,1);const lm=new THREE.Mesh(lg,oak);lm.position.set(0,0,0.28);lid.add(lm);
  for(const x of [-0.36,0,0.36]){const b=new THREE.Mesh(new THREE.TorusGeometry(0.285,0.018,4,12,Math.PI),iron);b.rotation.y=Math.PI/2;b.scale.set(1,0.55,1);b.position.set(x,0,0.28);lid.add(b)}
  lid.add(bx(0.1,0.12,0.03,brass,0,-0.04,0.575));lid.position.set(0,0.42,-0.28);g.add(lid);
  const gold=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.06,0.48),new THREE.MeshStandardMaterial({color:0xe8b840,emissive:0xd89a20,emissiveIntensity:0.55,roughness:0.3,metalness:0.9}));gold.position.y=0.38;g.add(gold);
  const glow=new THREE.PointLight(0xffc860,0.0,4,2);glow.position.set(0,0.7,0);g.add(glow);
  g.position.set(7.4,1.36,0.4);g.rotation.y=0.25;g.traverse(o=>{if(o.isMesh)o.castShadow=true});SHIP.g.add(g);TREASURE.g=g;TREASURE.lid=lid;TREASURE.glow=glow;
  const c=Math.cos(SHIP.a),s=Math.sin(SHIP.a);POIS.push({kind:'treasure',name:tx(['Kistan','The chest']),x:SHIP.x+7.4*c-0.4*s,y:SHIP.y+7.4*s+0.4*c,r:1.7})}
function openTreasure(p){if(TREASURE.open)return;TREASURE.open=true;p.r=0;S.money+=150;S.treasure=true;blip(880,0.12);setTimeout(()=>blip(1320,0.1),120);
  toast(tr('Piratskatt!','Pirate treasure!'),tr('Locket knarrar upp. Under en gammal sjökarta ligger mynt och sedlar: 150 kr. Någon har skrivit "Hoppet 1894" på insidan av locket.','The lid creaks open. Under an old sea chart lie coins and notes: 150 kr. Someone has written "Hoppet 1894" inside the lid.'),'#e8b840')}
function updateTreasure(dt){if(!TREASURE.g)return;const near=Math.hypot(P.x-SHIP.x,P.y-SHIP.y)<40;if(TREASURE.open){TREASURE.t=Math.min(1,TREASURE.t+dt*1.5);TREASURE.lid.rotation.x=-1.9*(1-Math.pow(1-TREASURE.t,3));TREASURE.glow.intensity=near?1.4*(0.85+0.15*Math.sin(CLOCK.t*3)):0}else TREASURE.glow.intensity=0}
function updateShip(){if(!SHIP.g)return;const t=CLOCK.t;SHIP.g.position.y=Math.sin(t*0.6)*0.05;SHIP.g.rotation.z=Math.sin(t*0.45)*0.012;SHIP.g.rotation.x=Math.sin(t*0.37+1)*0.006}
const VEGA={x:3575,y:1088,smoke:[],sx:0,sy:0,sh:0};
function makeVega(){const b=BLD.find(q=>Math.hypot(q.cx-VEGA.x,q.cy-VEGA.y)<4);if(!b)return;const o=obbOf(b.pts,b.n);if(!o)return;const st=styleOf(b);
  let L=o.u1-o.u0,W=o.v1-o.v0,ux=o.ux,uy=o.uy;const cu=(o.u0+o.u1)/2,cv=(o.v0+o.v1)/2;const cx=cu*ux-cv*uy,cy=cu*uy+cv*ux;if(W>L){const t=L;L=W;W=t;const nx=-uy,ny=ux;ux=nx;uy=ny}
  let gmin=1e9,gmax=-1e9;for(let i=0;i<b.n;i++){const h=groundAt(b.pts[2*i],b.pts[2*i+1]);gmin=Math.min(gmin,h);gmax=Math.max(gmax,h)}gmax=Math.max(gmax,0.6);const f0=Math.max(0.7,(gmin+gmax)/2+0.35);
  const ridge=f0+st.wallH+(W/2)*Math.tan(st.pitch*Math.PI/180);const chx=cx+ux*L*0.18,chy=cy+uy*L*0.18;
  const g=new THREE.Group();const brick=mat(0x8a4030,{roughness:0.95}),capm=mat(0x3a3a3a,{roughness:0.8});
  const ch=new THREE.Mesh(new THREE.BoxGeometry(0.6,ridge-f0-st.wallH+1.6,0.6),brick);ch.position.set(chx,f0+st.wallH+(ridge-f0-st.wallH+1.6)/2,chy);ch.rotation.y=-Math.atan2(uy,ux);g.add(ch);
  const cap=new THREE.Mesh(new THREE.BoxGeometry(0.72,0.08,0.72),capm);cap.position.set(chx,ridge+0.85,chy);cap.rotation.y=ch.rotation.y;g.add(cap);
  VEGA.sx=chx;VEGA.sy=chy;VEGA.sh=ridge+0.9;
  const r=mulberry32(1994);const put=(m,x,y,rot)=>{m.position.set(x,groundAt(x,y),y);m.rotation.y=rot||0;g.add(m)};
  // apple trees and a birch-shaded corner, lilacs along the road
  for(const [x,y] of [[3560,1097],[3589,1101],[3557,1083]])put(makeAppleTree(r),x,y,r()*TAU);
  const lil=mat(0x4e7a36,{roughness:0.9}),lil2=mat(0x5f8a40,{roughness:0.9}),fl=mat(0x9a88a6,{roughness:0.9});
  for(const [x,y] of [[3556,1106],[3563,1107],[3586,1107],[3593,1105]]){const lg=new THREE.Group();for(let i=0;i<6;i++){const a=r()*TAU,dd=r()*0.9;lg.add(sph(0.7+r()*0.35,i%2?lil:lil2,Math.cos(a)*dd,0.9+r()*1.1,Math.sin(a)*dd,1,1.1,1))}for(let i=0;i<4;i++){const a=r()*TAU,dd=0.6+r()*0.7;lg.add(sph(0.09,fl,Math.cos(a)*dd,1.4+r()*1.2,Math.sin(a)*dd,1,1.6,1))}put(lg,x,y)}
  // white plastic garden table and chairs on the lawn in front of the door
  const wp=mat(0xf4f4f0,{roughness:0.45});const tg=new THREE.Group();tg.add(cyl(0.5,0.5,0.04,wp,0,0.72,0,20));tg.add(cyl(0.04,0.05,0.7,wp,0,0.36,0,8));tg.add(cyl(0.3,0.32,0.03,wp,0,0.02,0,14));
  for(let i=0;i<3;i++){const a=i/3*TAU+0.4;const c=new THREE.Group();c.add(bx(0.46,0.04,0.44,wp,0,0.44,0));const bk=bx(0.46,0.46,0.04,wp,0,0.68,-0.22);bk.rotation.x=-0.18;c.add(bk);for(const [lx,lz] of [[-0.2,-0.18],[0.2,-0.18],[-0.2,0.18],[0.2,0.18]])c.add(cyl(0.02,0.022,0.44,wp,lx,0.22,lz,6));c.position.set(Math.cos(a)*0.85,0,Math.sin(a)*0.85);c.rotation.y=-a-Math.PI/2;tg.add(c)}
  let fnx=-uy,fny=ux;if(fny<0){fnx=-fnx;fny=-fny}// the side facing Rindövägen
  const fx=cx+fnx*(W/2+4.5),fy=cy+fny*(W/2+4.5);put(tg,fx+ux*2.5,fy+uy*2.5,r()*TAU);
  // a woodpile under a little roof against the gable
  {const wg=new THREE.Group();const lg=mat(0x8a6a44,{roughness:0.95}),end=mat(0xc8a070,{roughness:0.9});for(let row=0;row<5;row++)for(let i=0;i<10;i++){const l=cyl(0.075,0.075,0.5,i%3?lg:end,-1.1+i*0.24+(row%2)*0.12,0.08+row*0.15,0,6);l.rotation.x=Math.PI/2;wg.add(l)}
    const rf=bx(2.8,0.05,0.9,mat(0x3c3e42,{roughness:0.7}),0,1.0,0);rf.rotation.x=0.18;wg.add(rf);const gx=cx+ux*(L/2+0.7),gy=cy+uy*(L/2+0.7);put(wg,gx,gy,-Math.atan2(uy,ux)+Math.PI/2)}
  // a gravel path from the road to the door
  scene.add(mergeStatic(g));
  POIS.push({kind:'vega',name:tx(['Stugan på Vega','The cottage at Vega']),x:cx+fnx*(W/2+1.5),y:cy+fny*(W/2+1.5),r:6})}
function updateVegaSmoke(dt){if(!VEGA.sh||Math.hypot(P.x-VEGA.sx,P.y-VEGA.sy)>600)return;
  if(!VEGA.tex){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const gr=x.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(235,235,235,0.55)');gr.addColorStop(1,'rgba(235,235,235,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);VEGA.tex=new THREE.CanvasTexture(c)}
  VEGA.acc=(VEGA.acc||0)+dt;if(VEGA.acc>0.45&&VEGA.smoke.length<18){VEGA.acc=0;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:VEGA.tex,transparent:true,depthWrite:false,opacity:0.5}));sp.position.set(VEGA.sx,VEGA.sh,VEGA.sy);sp.scale.setScalar(0.6);scene.add(sp);VEGA.smoke.push({sp,t:0})}
  for(let i=VEGA.smoke.length-1;i>=0;i--){const q=VEGA.smoke[i];q.t+=dt;const u=q.t/7;if(u>=1){scene.remove(q.sp);q.sp.material.dispose();VEGA.smoke.splice(i,1);continue}q.sp.position.y+=dt*(0.55-u*0.2);q.sp.position.x+=dt*0.35;q.sp.position.z+=dt*0.12;q.sp.scale.setScalar(0.6+u*3.2);q.sp.material.opacity=0.45*(1-u)*Math.min(1,q.t*2)}}
// Waxholms Hotell's corner turret: round tower, red-brown upper storey, slate spire with a finial
function makeTurret(H){const g=new THREE.Group();const cream=new THREE.MeshStandardMaterial({color:0xe0d2ae,roughness:0.85}),red=new THREE.MeshStandardMaterial({color:0x7a3424,roughness:0.8}),slate=new THREE.MeshStandardMaterial({color:0x3a3d42,roughness:0.7}),win=new THREE.MeshStandardMaterial({color:0x1c2228,roughness:0.2,metalness:0.3}),trim=new THREE.MeshStandardMaterial({color:0xf2eee4,roughness:0.8});
  const R=2.7;const c1=new THREE.Mesh(new THREE.CylinderGeometry(R,R*1.04,H,16),cream);c1.position.y=H/2;g.add(c1);
  const c2=new THREE.Mesh(new THREE.CylinderGeometry(R*1.02,R*1.02,3.2,16),red);c2.position.y=H+1.6;g.add(c2);
  for(const yy of [H,H+3.2]){const r=new THREE.Mesh(new THREE.CylinderGeometry(R*1.1,R*1.1,0.25,16),trim);r.position.y=yy;g.add(r)}
  for(let f=0;f<3;f++)for(let k=0;k<6;k++){const a=k/6*Math.PI*2;const w=new THREE.Mesh(new THREE.BoxGeometry(0.9,1.5,0.1),win);const yy=f<2?2.4+f*2.9:H+1.6;if(yy>H-0.8&&f<2)continue;w.position.set(Math.cos(a)*(R*1.03+0.04),yy,Math.sin(a)*(R*1.03+0.04));w.rotation.y=-a+Math.PI/2;g.add(w)}
  const sp=new THREE.Mesh(new THREE.ConeGeometry(R*1.18,7.5,8),slate);sp.position.y=H+3.2+3.75;g.add(sp);
  const fin=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,1.6,6),slate);fin.position.y=H+3.2+7.5+0.6;g.add(fin);const ball=new THREE.Mesh(new THREE.SphereGeometry(0.18,8,6),new THREE.MeshStandardMaterial({color:0xb08a3a,metalness:0.7,roughness:0.35}));ball.position.y=H+3.2+7.5+0.4;g.add(ball);
  return g}
// ---------- a football on the pitch: run (or drive) into it and it flies off; a goal gets a cheer ----------
const BALL={m:null,x:0,y:0,h:0,vx:0,vy:0,vh:0,f:null,cool:0,goalT:0};const _bq=new THREE.Quaternion(),_bax=new THREE.Vector3();
function ballTex(){const W=256,H=128,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const im=x.createImageData(W,H);const C=[[0,0,1],[0,0,-1]];const t=Math.atan(0.5);
  for(let k=0;k<5;k++){const a1=k*72*Math.PI/180,a2=(k*72+36)*Math.PI/180;C.push([Math.cos(t)*Math.cos(a1),Math.cos(t)*Math.sin(a1),Math.sin(t)]);C.push([Math.cos(t)*Math.cos(a2),Math.cos(t)*Math.sin(a2),-Math.sin(t)])}
  for(let j=0;j<H;j++){const la=Math.PI/2-j/H*Math.PI;for(let i=0;i<W;i++){const lo=i/W*TAU;const p=[Math.cos(la)*Math.cos(lo),Math.cos(la)*Math.sin(lo),Math.sin(la)];let blk=false,seam=false;
    for(const q of C){const d=p[0]*q[0]+p[1]*q[1]+p[2]*q[2];if(d<0.8)continue;const ang=Math.acos(Math.min(1,d));// pentagon edge in the tangent plane
      const up=Math.abs(q[2])>0.9?[1,0,0]:[0,0,1];const e1=[up[1]*q[2]-up[2]*q[1],up[2]*q[0]-up[0]*q[2],up[0]*q[1]-up[1]*q[0]];const l1=Math.hypot(...e1);const e2=[q[1]*e1[2]-q[2]*e1[1],q[2]*e1[0]-q[0]*e1[2],q[0]*e1[1]-q[1]*e1[0]];
      const phi=Math.atan2((p[0]*e2[0]+p[1]*e2[1]+p[2]*e2[2])/l1,(p[0]*e1[0]+p[1]*e1[1]+p[2]*e1[2])/l1);const sec=TAU/5;const r=0.36*Math.cos(Math.PI/5)/Math.cos(((phi%sec)+sec)%sec-Math.PI/5);if(ang<r)blk=true;else if(ang<r*1.04+0.012)seam=true}
    const o=(j*W+i)*4;const v=blk?26:seam?150:244;im.data[o]=im.data[o+1]=im.data[o+2]=v;im.data[o+3]=255}}
  x.putImageData(im,0,0);const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=4;return tx}
function makeBall(f){const m=new THREE.Mesh(new THREE.SphereGeometry(0.11,22,16),new THREE.MeshStandardMaterial({map:ballTex(),roughness:0.45}));m.castShadow=true;scene.add(m);BALL.m=m;BALL.f=f;resetBall()}
function resetBall(){const f=BALL.f;BALL.x=f.x;BALL.y=f.y;BALL.h=surfAt(f.x,f.y,f.h+1)+0.11;BALL.vx=BALL.vy=BALL.vh=0;BALL.goalT=0}
function kickThump(hard){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(hard?150:120,t);o.frequency.exponentialRampToValueAtTime(55,t+0.12);g.gain.setValueAtTime(hard?0.22:0.14,t);g.gain.exponentialRampToValueAtTime(0.0001,t+0.16);o.connect(g);g.connect(master);o.start(t);o.stop(t+0.2)}
function updateBall(dt){const B=BALL;if(!B.m)return;const pd=Math.hypot(P.x-B.x,P.y-B.y),moving=Math.hypot(B.vx,B.vy)>0.02||B.vh!==0;
  if(pd>250&&!moving){B.m.visible=pd<700;if(pd>400&&Math.hypot(B.x-B.f.x,B.y-B.f.y)>2)resetBall();return}B.m.visible=true;
  if(B.goalT>0){B.goalT-=dt;if(B.goalT<=0)resetBall()}
  // a kick: whatever you are on (or in) touches the ball while moving; mostly straight ahead, a little off the point of contact
  B.cool-=dt;const pr=P.mode==='foot'?0.4:P.mode==='car'?(P.veh&&P.veh.big?2.6:1.5):P.mode==='swim'?0.5:P.mode==='boat'?1.8:0.7;const dx=B.x-P.x,dy=B.y-P.y,d=Math.hypot(dx,dy),ps=Math.abs(P.spd);
  if(d<pr+0.11&&B.h<P.h+1.1){if(ps>0.35&&B.cool<=0){const ca=Math.cos(P.a)*Math.sign(P.spd),sa=Math.sin(P.a)*Math.sign(P.spd);const nx=d>1e-3?dx/d:ca,ny=d>1e-3?dy/d:sa;let kx=ca*0.75+nx*0.25,ky=sa*0.75+ny*0.25;const kl=Math.hypot(kx,ky)||1;kx/=kl;ky/=kl;
      const run=P.mode==='foot'&&keys.shift;const sp=P.mode==='foot'?ps*(run?1.7:1.5)+(run?5:2.5):ps*1.25+2;B.vx=kx*sp;B.vy=ky*sp;B.vh=P.mode==='foot'?(run?2.2+Math.random()*2.2:0.8+Math.random()*0.8):1.5+Math.random();B.cool=0.3;kickThump(run||P.mode!=='foot')}
    else if(d>1e-3){B.x=P.x+dx/d*(pr+0.115);B.y=P.y+dy/d*(pr+0.115)}}
  // flight, bounce and roll; it floats if it ends up in the water
  const gnd=groundAt(B.x,B.y),wet=gnd<-0.05;const floor=(wet?0.02:surfAt(B.x,B.y,B.h))+0.11;B.vh-=9.8*dt;B.h+=B.vh*dt;
  if(B.h<=floor){B.h=floor;if(B.vh<-1.2&&!wet)B.vh=-B.vh*0.55;else B.vh=0}
  const onG=B.h<=floor+0.01,sp0=Math.hypot(B.vx,B.vy);if(onG){const k=Math.max(0,1-(wet?1.6:0.75)*dt)-(!wet?Math.min(0.02,0.25*dt/Math.max(0.3,sp0)):0);B.vx*=Math.max(0,k);B.vy*=Math.max(0,k)}else{B.vx*=1-0.04*dt;B.vy*=1-0.04*dt}
  if(Math.hypot(B.vx,B.vy)<0.03&&onG){B.vx=B.vy=0}
  const nx=B.x+B.vx*dt,ny=B.y+B.vy*dt;if(buildingAt(nx,ny,0.11)||surfAt(nx,ny,B.h)>B.h+0.3){B.vx*=-0.45;B.vy*=-0.45}else{
    // the goals: in between the posts and under the bar is a goal; the net stops it
    const f=B.f,ca=Math.cos(f.a),sa=Math.sin(f.a);const u0=(B.x-f.x)*ca+(B.y-f.y)*sa,u1=(nx-f.x)*ca+(ny-f.y)*sa,v1=-(nx-f.x)*sa+(ny-f.y)*ca,hh=B.h-f.h;const gl=f.L/2;
    if(Math.abs(u1)>gl&&Math.abs(u1)<gl+2.2&&Math.abs(v1)<3.75&&hh<2.5){if(Math.abs(u0)<=gl&&B.goalT<=0&&Math.abs(v1)<3.6&&hh<2.4){B.goalT=3.5;toast(tr('MÅÅÅL!','GOAL!'),tr('Bollen rasslar i nätet. Läktaren är tom, men någonstans jublar Ravelli.','The ball rattles into the net. The stands are empty, but somewhere Ravelli is cheering.'),'#ffe81a');blip(660,0.15);setTimeout(()=>blip(990,0.2),160)}
      if(Math.abs(u1)>gl+1.7){B.vx*=-0.2;B.vy*=-0.2}else{B.x=nx;B.y=ny}}
    else{B.x=nx;B.y=ny}}
  const v=Math.hypot(B.vx,B.vy);if(v>0.01){_bax.set(B.vy,0,-B.vx).normalize();_bq.setFromAxisAngle(_bax,v*dt/0.11);B.m.quaternion.premultiply(_bq)}
  B.m.position.set(B.x,B.h,B.y)}
let NET_TEX=null;function netTex(){if(!NET_TEX){const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.clearRect(0,0,32,32);x.strokeStyle='rgba(250,250,250,1)';x.lineWidth=3;x.strokeRect(1.5,1.5,29,29);NET_TEX=c}const t=new THREE.CanvasTexture(NET_TEX);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t}
// a football pitch: chalk lines, two goals with nets, and a bench on the side
function makePitch(L,W){const g=new THREE.Group();const chalk=new THREE.MeshStandardMaterial({color:0xf4f4ee,roughness:0.9}),post=new THREE.MeshStandardMaterial({color:0xf8f8f8,roughness:0.5}),net=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.9,transparent:true,opacity:0.35,side:THREE.DoubleSide,depthWrite:false});
  const lw=0.12,Y=0.03;const ln=(x0,z0,x1,z1)=>{const L2=Math.hypot(x1-x0,z1-z0);const m=new THREE.Mesh(new THREE.BoxGeometry(L2+lw,0.02,lw),chalk);m.position.set((x0+x1)/2,Y,(z0+z1)/2);m.rotation.y=-Math.atan2(z1-z0,x1-x0);g.add(m)};
  const rect=(x0,z0,x1,z1)=>{ln(x0,z0,x1,z0);ln(x1,z0,x1,z1);ln(x1,z1,x0,z1);ln(x0,z1,x0,z0)};
  rect(-L/2,-W/2,L/2,W/2);ln(0,-W/2,0,W/2);
  const ring=new THREE.Mesh(new THREE.RingGeometry(7.4,7.4+lw,48),chalk);ring.rotation.x=-Math.PI/2;ring.position.y=Y+0.01;g.add(ring);
  const spot=new THREE.Mesh(new THREE.CircleGeometry(0.2,12),chalk);spot.rotation.x=-Math.PI/2;spot.position.y=Y+0.01;g.add(spot);
  for(const sd of [-1,1]){const gx=sd*L/2;rect(gx-sd*14,-15,gx,15);rect(gx-sd*4.5,-7,gx,7);
    const ps=spot.clone();ps.position.x=gx-sd*10;g.add(ps);
    const gw=7.32/2,gh=2.44,dep=1.8;for(const z of [-gw,gw]){const p1=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,gh,8),post);p1.position.set(gx,gh/2,z);g.add(p1)}
    const bar=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,gw*2,8),post);bar.rotation.x=Math.PI/2;bar.position.set(gx,gh,0);g.add(bar);
    // the net: a knotted mesh texture on the back, the sides (high at the crossbar, lower at the back) and a top that slopes straight back from the crossbar
    const bh=gh*0.8,netM=(w,h)=>{const m=new THREE.MeshStandardMaterial({map:netTex(),transparent:true,alphaTest:0.25,side:THREE.DoubleSide,roughness:0.9,depthWrite:false});m.map.repeat.set(w/0.12,h/0.12);return m};
    const back=new THREE.Mesh(new THREE.PlaneGeometry(gw*2,bh),netM(gw*2,bh));back.position.set(gx+sd*dep,bh/2,0);back.rotation.y=Math.PI/2;g.add(back);
    const tl=Math.hypot(dep,gh-bh);const top=new THREE.Mesh(new THREE.PlaneGeometry(tl,gw*2),netM(tl,gw*2));top.rotation.set(-Math.PI/2,0,-sd*Math.atan2(gh-bh,dep),'ZXY');top.position.set(gx+sd*dep/2,(gh+bh)/2,0);g.add(top);
    for(const z of [-gw,gw]){const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(sd*dep,0);sh.lineTo(sd*dep,bh);sh.lineTo(0,gh);sh.closePath();const sg=new THREE.ShapeGeometry(sh);const m=netM(1,1);m.map.repeat.set(1/0.12,1/0.12);const sdn=new THREE.Mesh(sg,m);sdn.position.set(gx,0,z);g.add(sdn)}
    // the frame that holds the net out: back posts, back bar, top rods and ground bars
    const fr=new THREE.MeshStandardMaterial({color:0xd8d8d8,roughness:0.5,metalness:0.3});const rod=(a,b)=>{const d=new THREE.Vector3().subVectors(b,a);const m=new THREE.Mesh(new THREE.CylinderGeometry(0.022,0.022,d.length(),6),fr);m.position.copy(a).add(b).multiplyScalar(0.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());g.add(m)};
    const V=(x,y,z)=>new THREE.Vector3(x,y,z);for(const z of [-gw,gw]){rod(V(gx+sd*dep,0,z),V(gx+sd*dep,bh,z));rod(V(gx,gh,z),V(gx+sd*dep,bh,z));rod(V(gx,0.02,z),V(gx+sd*dep,0.02,z))}rod(V(gx+sd*dep,bh,-gw),V(gx+sd*dep,bh,gw));rod(V(gx+sd*dep,0.02,-gw),V(gx+sd*dep,0.02,gw))}
  const wood=new THREE.MeshStandardMaterial({color:0x8a6a48,roughness:0.9});const bench=new THREE.Group();bench.add(bx(3,0.08,0.4,wood,0,0.45,0));bench.add(bx(3,0.4,0.06,wood,0,0.75,0.2));for(const x of [-1.3,1.3])bench.add(bx(0.08,0.45,0.4,wood,x,0.22,0));bench.position.set(0,0,W/2+3);g.add(bench);
  return g}
// ---------- Vaxholms kastell: granite ramparts, the courtyard ranges, the keep and its round tower ----------
function fortTex(win){const c=document.createElement('canvas');c.width=256;c.height=256;const x=c.getContext('2d');x.fillStyle='#b9b3a6';x.fillRect(0,0,256,256);const r=mulberry32(win?11:12);
  for(let row=0;row<16;row++){let px=-(row%2)*12;while(px<256){const w=18+r()*22;const g=168+r()*34|0;x.fillStyle=`rgb(${g},${g-4},${g-12})`;x.fillRect(px+1,row*16+1,w-2,14);px+=w}}
  x.fillStyle='rgba(60,58,52,0.25)';for(let i=0;i<90;i++)x.fillRect(r()*256,r()*256,3+r()*8,2+r()*5);
  if(win){for(let f=0;f<2;f++)for(let k=0;k<4;k++){const wx=k*64+22,wy=f*128+40;x.fillStyle='#e8e4da';x.fillRect(wx-3,wy-3,26,46);x.fillStyle='#1e2226';x.fillRect(wx,wy,20,40);x.fillStyle='#d8d4ca';x.fillRect(wx+9,wy,2,40);x.fillRect(wx,wy+18,20,2)}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;return t}
function hipRoofGeo(L,D,h){const a=L/2,b=D/2,r=Math.max(0,a-b);const v=[[-a,0,-b],[a,0,-b],[a,0,b],[-a,0,b],[-r,h,0],[r,h,0]];const f=[[0,4,5],[0,5,1],[1,5,2],[2,5,4],[2,4,3],[3,4,0]];const pos=[];
  for(const t of f)for(const i of t)pos.push(...v[i]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(pos.length/3*2),2));g.computeVertexNormals();return g}
function makeFortress(){const g=new THREE.Group();const H=FORT.h;const stone=new THREE.MeshStandardMaterial({map:fortTex(false),color:0xe4e0d8,roughness:0.95,side:THREE.DoubleSide}),
    facade=new THREE.MeshStandardMaterial({map:fortTex(true),color:0xf0ece4,roughness:0.9}),roof=new THREE.MeshStandardMaterial({color:0x4a4d52,roughness:0.75,metalness:0.15,side:THREE.DoubleSide}),cap=new THREE.MeshStandardMaterial({color:0xa9a398,roughness:0.95});
  // rampart walls round the whole footprint, from below the waterline up to a low parapet
  {const P=FORT.outer,pos=[],uv=[];let acc=0;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2){const ax=P[j],ay=P[j+1],bx_=P[i],by_=P[i+1];const L=Math.hypot(bx_-ax,by_-ay);const y0=-2,y1=H+1.1;
      pos.push(ax,y0,ay,bx_,y0,by_,bx_,y1,by_,ax,y0,ay,bx_,y1,by_,ax,y1,ay);const u0=acc/16,u1=(acc+L)/16;uv.push(u0,0,u1,0,u1,(y1-y0)/16,u0,0,u1,(y1-y0)/16,u0,(y1-y0)/16);acc+=L;
      // parapet cap
      const nx=-(by_-ay)/L*0.7,ny=(bx_-ax)/L*0.7;pos.push(ax,y1,ay,bx_,y1,by_,bx_+nx,y1,by_+ny,ax,y1,ay,bx_+nx,y1,by_+ny,ax+nx,y1,ay+ny);uv.push(0,0,0,0,0,0,0,0,0,0,0,0)}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.computeVertexNormals();g.add(new THREE.Mesh(geo,stone))}
  // a range of the fortress along one courtyard edge, built outward from the courtyard
  const range=(ax,ay,bx_,by_,depth,height,trim0,trim1)=>{const dx=bx_-ax,dy=by_-ay,L0=Math.hypot(dx,dy);const ux=dx/L0,uy=dy/L0;let nx=-uy,ny=ux;const mx=(ax+bx_)/2,my=(ay+by_)/2;if(pipF(FORT.inner,mx+nx*1.5,my+ny*1.5)){nx=-nx;ny=-ny}
    const L=L0-(trim0||0)-(trim1||0);const cx=ax+ux*((trim0||0)+L/2)+nx*depth/2,cy=ay+uy*((trim0||0)+L/2)+ny*depth/2;const grp=new THREE.Group();
    const geo=new THREE.BoxGeometry(L,height,depth);const u=geo.attributes.uv,n=geo.attributes.normal;for(let i=0;i<u.count;i++){const ax2=Math.abs(n.getX(i)),az=Math.abs(n.getZ(i));if(ax2>0.5)u.setXY(i,u.getX(i)*depth/16,u.getY(i)*height/8);else if(az>0.5)u.setXY(i,u.getX(i)*L/16,u.getY(i)*height/8);else u.setXY(i,0,0)}
    const m=new THREE.Mesh(geo,facade);m.position.y=height/2;grp.add(m);
    const hr=new THREE.Mesh(hipRoofGeo(L+0.6,depth+0.6,3.2),roof);hr.position.y=height+0.25;grp.add(hr);
    grp.add(bx(L+0.5,0.4,depth+0.5,cap,0,height+0.05,0));
    grp.position.set(cx,H,cy);grp.rotation.y=-Math.atan2(uy,ux);g.add(grp);return grp};
  const I=FORT.inner;
  range(I[0],I[1],I[2],I[3],13,11);            // west range
  range(I[2],I[3],I[4],I[5],13,11,0,0);        // north range
  range(I[4],I[5],I[6],I[7],12,10.5,4,0);      // long north-east range
  range(I[6],I[7],I[10],I[11],9,8);            // south-east wing
  // the keep: a tall square tower at the north corner, flat roof behind a parapet
  {const k=new THREE.Group();const W=20,D=19,Ht=25;const geo=new THREE.BoxGeometry(W,Ht,D);const u=geo.attributes.uv,n=geo.attributes.normal;for(let i=0;i<u.count;i++){if(Math.abs(n.getY(i))>0.5)u.setXY(i,0,0);else u.setXY(i,u.getX(i)*W/16,u.getY(i)*Ht/8)}
    const m=new THREE.Mesh(geo,facade);m.position.y=Ht/2;k.add(m);k.add(bx(W+0.6,1.2,D+0.6,cap,0,Ht+0.6,0));k.add(bx(W-1,0.2,D-1,roof,0,Ht+0.5,0));
    for(const [sx,sz] of [[-1,-1],[1,-1],[1,1],[-1,1]])k.add(bx(1.6,1.6,1.6,cap,sx*(W/2-0.4),Ht+1.6,sz*(D/2-0.4)));
    k.position.set(478,H,-106);k.rotation.y=-0.62;g.add(k);
    // the old round tower beside it
    const rt=new THREE.Group();const cg=new THREE.CylinderGeometry(7.5,7.8,21,28,1,true);const cu=cg.attributes.uv;for(let i=0;i<cu.count;i++)cu.setXY(i,cu.getX(i)*47/16,cu.getY(i)*21/8);rt.add(new THREE.Mesh(cg,facade));rt.children[0].position.y=10.5;
    rt.add(new THREE.Mesh(new THREE.CylinderGeometry(8.1,8.1,1.1,28),cap));rt.children[1].position.y=21.3;const top=new THREE.Mesh(new THREE.CylinderGeometry(7.4,7.4,0.3,28),roof);top.position.y=21.2;rt.add(top);
    rt.position.set(462,H,-126);g.add(rt)}
  // the round battery on the west side, low with a dark conical roof
  {const b=new THREE.Group();const cg=new THREE.CylinderGeometry(12,12.4,7,32,1,true);const cu=cg.attributes.uv;for(let i=0;i<cu.count;i++)cu.setXY(i,cu.getX(i)*75/16,cu.getY(i)*7/8);const w=new THREE.Mesh(cg,facade);w.position.y=3.5;b.add(w);
    const rf=new THREE.Mesh(new THREE.ConeGeometry(12.8,3.6,32),roof);rf.position.y=7+1.8;b.add(rf);b.position.set(437,H,-70);g.add(b)}
  // courtyard flagpole
  {const fp=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.1,14,8),new THREE.MeshStandardMaterial({color:0xf2f2ee}));fp.position.set(505,H+7,-52);g.add(fp)}
  return g}
// merge a static group into one mesh per material so it costs few draw calls
function mergeStatic(root){root.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert();const byMat=new Map();const keep=[];
  root.traverse(o=>{if(!o.isMesh)return;if(Array.isArray(o.material)||o.isInstancedMesh){keep.push(o);return}const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
    if(!g.attributes.uv)g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
    for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal'&&k!=='uv')g.deleteAttribute(k);
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));let a=byMat.get(o.material);if(!a){a=[];byMat.set(o.material,a)}a.push(g)});
  const out=new THREE.Group();out.position.copy(root.position);out.rotation.copy(root.rotation);out.scale.copy(root.scale);
  for(const [m,gs] of byMat){let n=0;for(const g of gs)n+=g.attributes.position.count;const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2);let o3=0,o2=0;
    for(const g of gs){P.set(g.attributes.position.array,o3);N.set(g.attributes.normal.array,o3);U.set(g.attributes.uv.array,o2);o3+=g.attributes.position.count*3;o2+=g.attributes.position.count*2}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));geo.setAttribute('normal',new THREE.BufferAttribute(N,3));geo.setAttribute('uv',new THREE.BufferAttribute(U,2));geo.computeBoundingSphere();
    const mm=new THREE.Mesh(geo,m);mm.castShadow=true;mm.receiveShadow=true;if(m.userData.ro!=null){mm.renderOrder=m.userData.ro;mm.castShadow=false}out.add(mm)}
  for(const o of keep){const w=o.clone();w.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld).multiply(new THREE.Matrix4().copy(o.matrix).invert()));out.add(w)}
  return out}
// ================= Badholmen: the islet off the west side of Vaxön, with a summer bar, coloured lights and party music =================
// Badholmen is the islet at x 874, y 384 (Jonas): cocktails in the white house, a BADHOLMEN sign on the red house's wall facing Kastellet
const BADH={x:874,y:384,bld:null,cx:874,cy:384,lights:null,kast:{x:500,y:40}};
function makeBadholmen(){if(BADH.x==null)return;BADH.cx=BADH.x;BADH.cy=BADH.y;const ci=c=>Math.floor((c-REG.x0)/CS),cj=c=>Math.floor((c-REG.y0)/CS);let k0=-1;
  for(let r=0;r<12&&k0<0;r++)for(let a=-r;a<=r&&k0<0;a++)for(let b=-r;b<=r;b++){const k=(cj(BADH.y)+b)*CW+ci(BADH.x)+a;if(COV[k]){k0=k;break}}
  const cells=new Set();if(k0>=0){const q=[k0];cells.add(k0);while(q.length&&cells.size<3000){const k=q.pop();for(const d of [1,-1,CW,-CW]){const n=k+d;if(cells.has(n)||!COV[n])continue;cells.add(n);q.push(n)}}}
  let sx=0,sy=0;for(const k of cells){sx+=REG.x0+(k%CW+0.5)*CS;sy+=REG.y0+(((k/CW)|0)+0.5)*CS}if(cells.size&&cells.size<3000){BADH.cx=sx/cells.size;BADH.cy=sy/cells.size}
  const onIs=(x,y)=>cells.size<3000?cells.has(cj(y)*CW+ci(x)):Math.hypot(x-BADH.x,y-BADH.y)<45;
  const isB=BLD.filter(b=>Math.hypot(b.cx-BADH.cx,b.cy-BADH.cy)<90&&onIs(b.cx,b.cy)).map(b=>({b,st:styleOf(b)}));BADH.list=isB.map(o=>[Math.round(o.b.cx),Math.round(o.b.cy),Math.round(o.b.area),o.st.wall,o.st.kind]);
  const big=o=>o.st.kind!=='shed'&&o.st.kind!=='skip';let wh=null,rd=null;for(const o of isB){if(!big(o))continue;if(/white|cream/.test(o.st.wall)&&(!wh||o.b.area>wh.b.area))wh=o;if(/falu|brick|salmon|pink/.test(o.st.wall)&&(!rd||o.b.area>rd.b.area))rd=o}
  if(!wh)for(const o of isB)if(big(o)&&o!==rd&&(!wh||o.b.area>wh.b.area))wh=o;if(!rd)for(const o of isB)if(o!==wh&&(!rd||o.b.area>rd.b.area))rd=o;
  const best=wh?wh.b:null;BADH.bld=best;BADH.red=rd?rd.b:null;if(rd)try{badholmenSign(rd.b,rd.st)}catch(e){console.error('badholmen sign',e)}
  // the bar's door: walk out from the house towards the middle of the islet until clear of the walls
  let px=BADH.cx,py=BADH.cy;if(best){let dx=BADH.cx-best.cx,dy=BADH.cy-best.cy,L=Math.hypot(dx,dy);if(L<2&&BADH.red){dx=best.cx-BADH.red.cx;dy=best.cy-BADH.red.cy;L=Math.hypot(dx,dy)}if(L<0.5){dx=1;dy=0;L=1}dx/=L;dy/=L;let t=0;while(buildingAt(best.cx+dx*t,best.cy+dy*t,0.5)&&t<40)t+=0.5;px=best.cx+dx*(t+1.5);py=best.cy+dy*(t+1.5)}
  POIS.push({kind:'badbar',name:'Badholmen',x:px,y:py,r:7});BADH.px=px;BADH.py=py;
  // strings of coloured bulbs from the eaves out to four poles, a little dance floor of deck boards in front
  const g=new THREE.Group();const COLS=[0xff3050,0xffd030,0x30e070,0x3090ff,0xff60e0,0xff8a20];const bulbs=[];const pole=mat(0x6a5a48,{roughness:0.9});
  const eh=best?Math.max(2.6,Math.min(6,(best.height||best.levels*3||4)*0.8)):3;const hx=best?best.cx:BADH.cx,hy=best?best.cy:BADH.cy;const rr=best?Math.sqrt(best.area)*0.55:3;
  for(let i=0;i<4;i++){const a=Math.atan2(py-hy,px-hx)+(i-1.5)*0.55;let L=rr+7;let x=hx+Math.cos(a)*L,y=hy+Math.sin(a)*L;for(let k=0;k<10&&(!onIs(x,y)||groundAt(x,y)<0.2||buildingAt(x,y,0.6));k++){L-=1.2;x=hx+Math.cos(a)*L;y=hy+Math.sin(a)*L}
    const gh=groundAt(x,y);const pm=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.07,3.2,6),pole);pm.position.set(x,gh+1.6,y);pm.castShadow=true;g.add(pm);
    const ax=hx+Math.cos(a)*(rr*0.85),ay=hy+Math.sin(a)*(rr*0.85),ah=groundAt(hx,hy)+eh;const bh=gh+3.15;const n=14;
    for(let j=0;j<=n;j++){const t=j/n;bulbs.push([lerp(ax,x,t),lerp(ah,bh,t)-Math.sin(Math.PI*t)*0.55,lerp(ay,y,t),COLS[(i*3+j)%COLS.length]])}
    if(i<3){const a2=Math.atan2(py-hy,px-hx)+(i-0.5)*0.55;const x2=hx+Math.cos(a2)*(rr+7),y2=hy+Math.sin(a2)*(rr+7);for(let j=1;j<10;j++){const t=j/10;bulbs.push([lerp(x,x2,t),bh-Math.sin(Math.PI*t)*0.4,lerp(y,y2,t),COLS[(i+j)%COLS.length]])}}}
  const bm=new THREE.InstancedMesh(new THREE.SphereGeometry(0.07,8,6),new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}),bulbs.length);const M4=new THREE.Matrix4(),C=new THREE.Color();
  bulbs.forEach((b,i)=>{M4.makeTranslation(b[0],b[1],b[2]);bm.setMatrixAt(i,M4);C.setHex(b[3]);bm.setColorAt(i,C)});bm.frustumCulled=false;g.add(bm);
  const wire=[];for(let i=1;i<bulbs.length;i++){const a=bulbs[i-1],b=bulbs[i];if(Math.hypot(a[0]-b[0],a[2]-b[2])<3)wire.push(a[0],a[1]+0.06,a[2],b[0],b[1]+0.06,b[2])}
  const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(wire,3));g.add(new THREE.LineSegments(wg,new THREE.LineBasicMaterial({color:0x222222})));
  scene.add(g);BADH.lights=bm;BADH.g=g;BADH.base=bulbs.map(b=>b[3])}
// a painted board on the wall of the red house that faces Kastellet
function badholmenSign(b,st){const n=b.n,P2=b.pts;let bestE=null;const kx=BADH.kast.x-b.cx,ky=BADH.kast.y-b.cy,kl=Math.hypot(kx,ky);
  for(let i=0;i<n;i++){const j=(i+1)%n;const ax=P2[2*i],ay=P2[2*i+1],bx=P2[2*j],by=P2[2*j+1];const L=Math.hypot(bx-ax,by-ay);if(L<2)continue;let nx=(by-ay)/L,ny=-(bx-ax)/L;const mx=(ax+bx)/2,my=(ay+by)/2;if(buildingAt(mx+nx*0.6,my+ny*0.6,0)===b){nx=-nx;ny=-ny}
    const sc=(nx*kx+ny*ky)/kl*Math.min(1,L/5);if(!bestE||sc>bestE.sc)bestE={sc,mx,my,nx,ny,L}}
  if(!bestE)return;const W=Math.min(4.6,bestE.L*0.72),H=W*0.2;const cv=document.createElement('canvas');cv.width=1024;cv.height=Math.round(1024*H/W);const c=cv.getContext('2d');
  c.fillStyle='#f4f1e8';c.fillRect(0,0,cv.width,cv.height);c.strokeStyle='#1c3a6e';c.lineWidth=14;c.strokeRect(10,10,cv.width-20,cv.height-20);c.fillStyle='#1c3a6e';c.textAlign='center';c.textBaseline='middle';c.font=`bold ${Math.round(cv.height*0.62)}px Georgia,serif`;
  c.save();c.translate(cv.width/2,cv.height/2+4);c.scale(1.18,1);c.fillText('BADHOLMEN',0,0);c.restore();const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;
  const f0=b.floor0!=null?b.floor0:groundAt(b.cx,b.cy)+0.4;const y=f0+Math.max(1.9,Math.min(st.wallH-0.5,st.wallH*0.72));
  const g=new THREE.Group();const bd=new THREE.Mesh(new THREE.BoxGeometry(W+0.1,H+0.1,0.05),mat(0x1c3a6e,{roughness:0.6}));g.add(bd);const fc=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshStandardMaterial({map:t,roughness:0.7}));fc.position.z=0.03;g.add(fc);
  g.position.set(bestE.mx+bestE.nx*0.09,y,bestE.my+bestE.ny*0.09);g.rotation.y=Math.atan2(bestE.nx,bestE.ny);scene.add(g);BADH.sign={x:g.position.x,y:g.position.z,h:y,nx:bestE.nx,ny:bestE.ny,W}}
function updateBadholmen(){if(!BADH.lights)return;const d=Math.hypot(P.x-BADH.cx,P.y-BADH.cy);BADH.g.visible=d<700;if(d>350)return;
  // the bulbs chase round in time with the music
  const t=CLOCK.t,beat=Math.floor(t*126/60),C=new THREE.Color();const bm=BADH.lights,n=BADH.base.length;
  for(let i=0;i<n;i++){const on=((i+beat)%3)!==0;C.setHex(BADH.base[(i+(beat>>2))%n]).multiplyScalar(on?1:0.25);bm.setColorAt(i,C)}bm.instanceColor.needsUpdate=true}
function partyLevel(){if(!BADH.lights)return 0;const d=Math.hypot(P.x-BADH.cx,P.y-BADH.cy);return d>175?0:0.95*(1-sstep(28,175,d))}

// ================= the Chinese restaurant at x -112, y -139 (Jonas): a red and gold sign, paper lanterns by the door =================
const CHINA={x:-112,y:-139,bld:null};
function makeChinese(){let b=buildingAt(CHINA.x,CHINA.y,0.5);if(!b){let bd=40;for(const o of BLD){const d=Math.hypot(o.cx-CHINA.x,o.cy-CHINA.y);if(d<bd){bd=d;b=o}}}if(!b)return;CHINA.bld=b;const st=styleOf(b);
  // the front is the wall that faces the nearest road
  const nr=nearRoad(b.cx,b.cy,80,null);const fx=nr?nr.x-b.cx:1,fy=nr?nr.y-b.cy:0,fl=Math.hypot(fx,fy)||1;const n=b.n,P2=b.pts;let E=null;
  for(let i=0;i<n;i++){const j=(i+1)%n;const ax=P2[2*i],ay=P2[2*i+1],bx2=P2[2*j],by2=P2[2*j+1];const L=Math.hypot(bx2-ax,by2-ay);if(L<2.5)continue;let nx=(by2-ay)/L,ny=-(bx2-ax)/L;const mx=(ax+bx2)/2,my=(ay+by2)/2;if(buildingAt(mx+nx*0.6,my+ny*0.6,0)===b){nx=-nx;ny=-ny}
    const sc=(nx*fx+ny*fy)/fl*Math.min(1,L/6);if(!E||sc>E.sc)E={sc,mx,my,nx,ny,L}}
  if(!E)return;const f0=b.floor0!=null?b.floor0:groundAt(b.cx,b.cy)+0.4;const g=new THREE.Group();
  // sign board: red with a gold border, gold letters
  const W=Math.min(5.2,E.L*0.75),H=W*0.24;const cv=document.createElement('canvas');cv.width=1024;cv.height=Math.round(1024*H/W);const c=cv.getContext('2d');
  c.fillStyle='#a8141c';c.fillRect(0,0,cv.width,cv.height);c.strokeStyle='#e8b830';c.lineWidth=12;c.strokeRect(14,14,cv.width-28,cv.height-28);c.lineWidth=3;c.strokeRect(32,32,cv.width-64,cv.height-64);
  c.fillStyle='#f2c440';c.textAlign='center';c.textBaseline='middle';c.font=`bold ${Math.round(cv.height*0.42)}px Georgia,serif`;c.fillText('GYLLENE DRAKEN',cv.width/2,cv.height*0.42);
  c.font=`${Math.round(cv.height*0.17)}px Georgia,serif`;c.fillText('KINESISK RESTAURANG · LUNCH 49:-',cv.width/2,cv.height*0.77);
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;
  const sy=f0+Math.max(2.0,Math.min(st.wallH-0.7,2.45));const sg=new THREE.Group();sg.add(new THREE.Mesh(new THREE.BoxGeometry(W+0.12,H+0.12,0.08),mat(0x5a0a0e,{roughness:0.6})));
  const fc=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshStandardMaterial({map:t,roughness:0.5,emissive:0xffffff,emissiveMap:t,emissiveIntensity:0}));fc.position.z=0.045;sg.add(fc);CHINA.signMat=fc.material;
  sg.position.set(E.mx+E.nx*0.1,sy,E.my+E.ny*0.1);sg.rotation.y=Math.atan2(E.nx,E.ny);g.add(sg);
  // two red paper lanterns with gold tassels either side of the door
  const lm=new THREE.MeshStandardMaterial({color:0xc81820,roughness:0.7,emissive:0xff3010,emissiveIntensity:0});CHINA.lanMat=lm;const gold=mat(0xd8a830,{roughness:0.4,metalness:0.6});const tx=-E.ny,ty=E.nx;
  for(const s of [-1,1]){const x=E.mx+tx*s*1.3+E.nx*0.55,y=E.my+ty*s*1.3+E.ny*0.55,h=f0+2.0;const l=new THREE.Group();
    const ball=new THREE.Mesh(new THREE.SphereGeometry(0.24,14,10),lm);ball.scale.y=0.85;l.add(ball);for(const yy of [0.22,-0.22]){const cap=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.1,0.05,10),gold);cap.position.y=yy;l.add(cap)}
    const ts=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.03,0.28,6),gold);ts.position.y=-0.38;l.add(ts);const rod=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.6,5),gold);rod.rotation.x=Math.PI/2;rod.position.set(0,0.3,-0.3);rod.rotation.y=0;l.add(rod);
    l.position.set(x,h,y);l.rotation.y=Math.atan2(E.nx,E.ny);g.add(l)}
  scene.add(g);CHINA.g=g;
  // the door: step out from the front wall
  let px=E.mx+E.nx*1.8,py=E.my+E.ny*1.8;for(let k=0;k<8&&buildingAt(px,py,0.4);k++){px+=E.nx;py+=E.ny}
  POIS.push({kind:'chinese',name:'Gyllene Draken',x:px,y:py,r:6});CHINA.px=px;CHINA.py=py}
function updateChinese(){if(!CHINA.g)return;const d=Math.hypot(P.x-CHINA.px,P.y-CHINA.py);CHINA.g.visible=d<900;const night=typeof S.time==='number'&&(S.time<5*60||S.time>21.5*60)?1:0.25;
  CHINA.lanMat.emissiveIntensity=night*(1.6+Math.sin(CLOCK.t*1.3)*0.1);CHINA.signMat.emissiveIntensity=night*0.35}
