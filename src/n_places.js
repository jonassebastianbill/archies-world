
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
  const st=seamTex();const roofM=new THREE.MeshStandardMaterial({map:st,color:0xffffff,metalness:0.45,roughness:0.45});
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
function makeAppleTree(r){const g=new THREE.Group();const bark=mat(0x5a4a3c,{roughness:1});const t=cyl(0.09,0.14,1.4,bark,0,0.7,0,7);t.rotation.z=(r()-0.5)*0.3;g.add(t);
  const leaf=mat(0x5e8a3a,{roughness:0.9}),leaf2=mat(0x739a44,{roughness:0.9}),bl=mat(0xf6f0f0,{roughness:0.8});
  for(let i=0;i<7;i++){const a=r()*TAU,d=0.3+r()*0.9;g.add(sph(0.6+r()*0.4,i%2?leaf:leaf2,Math.cos(a)*d,1.8+r()*0.8,Math.sin(a)*d,1,0.75,1))}
  for(let i=0;i<14;i++){const a=r()*TAU,d=0.4+r()*1.1;g.add(sph(0.07,bl,Math.cos(a)*d,1.9+r()*0.9,Math.sin(a)*d))}return g}
function addCustomPlaces(){
  // Jonas's two gambrel houses and the fruit trees along the drive
  placeOnFootprint((L,W)=>makeGambrel(L,W,{porch:true,deck:true}),1200,-733);
  placeOnFootprint((L,W)=>makeGambrel(L,W,{porch:true,wall:'#d6a446'}),1213,-732);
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
    const kx=814,ky=-114;const kg=new THREE.Group();const post=mat(0x2a2a2c);kg.add(bx(0.1,2.4,0.1,post,-1.6,1.2,0));kg.add(bx(0.1,2.4,0.1,post,1.6,1.2,0));
    const board=new THREE.Mesh(new THREE.BoxGeometry(3.6,0.9,0.06),[post,post,post,post,new THREE.MeshStandardMaterial({map:labelTex2('#123a72','#ffffff',['Restaurang & Pub','KAJKANTEN'],3.6,0.9),roughness:0.5}),post]);board.position.y=2.1;kg.add(board);
    kg.position.set(kx,groundAt(kx,ky),ky);kg.rotation.y=Math.atan2(fx-kx,fy-ky);scene.add(kg)}
  // football pitch(es)
  for(const f of FIELDS){const pg=makePitch(f.L,f.W);pg.position.set(f.x,f.h,f.y);pg.rotation.y=-f.a;scene.add(pg)}
  // Söderhamnen quay and the Waxholms Hotell turret on its harbour corner
  scene.add(mergeStatic(makeQuay()));
  { const tx=272.6,ty=66.4;const h=BLD.find(b=>Math.hypot(b.cx-245,b.cy-52)<5);const H=h?styleOf(h).wallH:8.75;const t=makeTurret(H+0.4);t.position.set(tx,groundAt(tx,ty)-0.3,ty);scene.add(mergeStatic(t))}
}
// Söderhamnen quay: a granite wall traced along the waterline, with a flat cap and iron bollards
function makeQuay(){const X0=140,X1=305,Y0=-8,Y1=118,G=2.5,ISO=-0.25,TOP=1.45,BOT=-2.2,CAP=2.4;const nx=Math.round((X1-X0)/G),ny=Math.round((Y1-Y0)/G);const v=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)v.push(groundAt(X0+i*G,Y0+j*G));
  const segs=[];const V=(i,j)=>v[j*(nx+1)+i];const ip=(ax,ay,av,bx,by,bv)=>{const t=(ISO-av)/(bv-av);return [ax+(bx-ax)*t,ay+(by-ay)*t]};
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=X0+i*G,y=Y0+j*G;const a=V(i,j),b=V(i+1,j),c=V(i+1,j+1),d=V(i,j+1);const P=[];
    if((a>ISO)!==(b>ISO))P.push(ip(x,y,a,x+G,y,b));if((b>ISO)!==(c>ISO))P.push(ip(x+G,y,b,x+G,y+G,c));if((c>ISO)!==(d>ISO))P.push(ip(x+G,y+G,c,x,y+G,d));if((d>ISO)!==(a>ISO))P.push(ip(x,y+G,d,x,y,a));
    if(P.length>=2)segs.push([P[0],P[1]]);if(P.length===4)segs.push([P[2],P[3]])}
  const pos=[],uv=[];let acc=0;const quad=(p0,p1,p2,p3,u0,u1,v0,v1)=>{pos.push(...p0,...p1,...p2,...p0,...p2,...p3);uv.push(u0,v0,u1,v0,u1,v1,u0,v0,u1,v1,u0,v1)};
  const bol=[];for(const [A,B] of segs){const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy);if(L<0.05)continue;let nx2=-dy/L,ny2=dx/L;const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;if(groundAt(mx+nx2*2,my+ny2*2)<groundAt(mx-nx2*2,my-ny2*2)){nx2=-nx2;ny2=-ny2}
    // n points inland; push the face a little out over the water
    const ax=A[0]-nx2*0.9,ay=A[1]-ny2*0.9,bx2=B[0]-nx2*0.9,by2=B[1]-ny2*0.9;const u0=acc/2,u1=(acc+L)/2;acc+=L;
    quad([ax,BOT,ay],[bx2,BOT,by2],[bx2,TOP,by2],[ax,TOP,ay],u0,u1,0,1.8);
    quad([ax,TOP,ay],[bx2,TOP,by2],[bx2+nx2*CAP,TOP,by2+ny2*CAP],[ax+nx2*CAP,TOP,ay+ny2*CAP],u0,u1,1.8,2.6);
    if(acc%14<L)bol.push([mx+nx2*0.5,my+ny2*0.5])}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();
  const tex=graniteTex();tex.repeat.set(1,1);const m=new THREE.MeshStandardMaterial({map:tex,color:0xe6e2da,roughness:0.92,side:THREE.DoubleSide});const grp=new THREE.Group();const mesh=new THREE.Mesh(g,m);mesh.receiveShadow=true;grp.add(mesh);
  const iron=new THREE.MeshStandardMaterial({color:0x1e1f21,roughness:0.6,metalness:0.4});for(const [x,y] of bol){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.2,0.55,10),iron);c.position.set(x,TOP+0.27,y);grp.add(c);const h=new THREE.Mesh(new THREE.SphereGeometry(0.2,10,6),iron);h.position.set(x,TOP+0.55,y);grp.add(h)}
  return grp}
// Waxholms Hotell's corner turret: round tower, red-brown upper storey, slate spire with a finial
function makeTurret(H){const g=new THREE.Group();const cream=new THREE.MeshStandardMaterial({color:0xe0d2ae,roughness:0.85}),red=new THREE.MeshStandardMaterial({color:0x7a3424,roughness:0.8}),slate=new THREE.MeshStandardMaterial({color:0x3a3d42,roughness:0.7}),win=new THREE.MeshStandardMaterial({color:0x1c2228,roughness:0.2,metalness:0.3}),trim=new THREE.MeshStandardMaterial({color:0xf2eee4,roughness:0.8});
  const R=2.7;const c1=new THREE.Mesh(new THREE.CylinderGeometry(R,R*1.04,H,16),cream);c1.position.y=H/2;g.add(c1);
  const c2=new THREE.Mesh(new THREE.CylinderGeometry(R*1.02,R*1.02,3.2,16),red);c2.position.y=H+1.6;g.add(c2);
  for(const yy of [H,H+3.2]){const r=new THREE.Mesh(new THREE.CylinderGeometry(R*1.1,R*1.1,0.25,16),trim);r.position.y=yy;g.add(r)}
  for(let f=0;f<3;f++)for(let k=0;k<6;k++){const a=k/6*Math.PI*2;const w=new THREE.Mesh(new THREE.BoxGeometry(0.9,1.5,0.1),win);const yy=f<2?2.4+f*2.9:H+1.6;if(yy>H-0.8&&f<2)continue;w.position.set(Math.cos(a)*(R*1.03+0.04),yy,Math.sin(a)*(R*1.03+0.04));w.rotation.y=-a+Math.PI/2;g.add(w)}
  const sp=new THREE.Mesh(new THREE.ConeGeometry(R*1.18,7.5,8),slate);sp.position.y=H+3.2+3.75;g.add(sp);
  const fin=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,1.6,6),slate);fin.position.y=H+3.2+7.5+0.6;g.add(fin);const ball=new THREE.Mesh(new THREE.SphereGeometry(0.18,8,6),new THREE.MeshStandardMaterial({color:0xb08a3a,metalness:0.7,roughness:0.35}));ball.position.y=H+3.2+7.5+0.4;g.add(ball);
  return g}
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
    const back=new THREE.Mesh(new THREE.PlaneGeometry(gw*2,gh*0.8),net);back.position.set(gx+sd*dep,gh*0.4,0);back.rotation.y=Math.PI/2;g.add(back);
    const top=new THREE.Mesh(new THREE.PlaneGeometry(dep,gw*2),net);top.rotation.x=-Math.PI/2;top.rotation.z=0;top.position.set(gx+sd*dep/2,gh*0.9,0);top.rotation.set(-Math.PI/2+sd*0.12,0,0);g.add(top);
    for(const z of [-gw,gw]){const sdn=new THREE.Mesh(new THREE.PlaneGeometry(dep,gh),net);sdn.position.set(gx+sd*dep/2,gh/2,z);g.add(sdn)}}
  const wood=new THREE.MeshStandardMaterial({color:0x8a6a48,roughness:0.9});const bench=new THREE.Group();bench.add(bx(3,0.08,0.4,wood,0,0.45,0));bench.add(bx(3,0.4,0.06,wood,0,0.75,0.2));for(const x of [-1.3,1.3])bench.add(bx(0.08,0.45,0.4,wood,x,0.22,0));bench.position.set(0,0,W/2+3);g.add(bench);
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
    const mm=new THREE.Mesh(geo,m);mm.castShadow=true;mm.receiveShadow=true;out.add(mm)}
  for(const o of keep){const w=o.clone();w.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld).multiply(new THREE.Matrix4().copy(o.matrix).invert()));out.add(w)}
  return out}
