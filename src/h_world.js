
// ================= state =================
const P={x:0,y:0,h:1,vy:0,a:0,spd:0,mode:'foot',veh:null,ph:0,steer:0};
const S={playing:false,paused:false,map:false,time:19*60+35,day:0,money:150,pant:0,recycled:0,found:0,ride:null,ff:false,stolen:0,crashCd:0};
const SPEC={foot:{walk:4.6,run:9,turn:2.8},bike:{max:11,acc:3.2,brk:6,turn:2.1,off:0.85,r:0.7},skate:{max:8,acc:2.4,brk:3,turn:1.9,off:0.7,r:0.5},moped:{max:14,acc:3.4,brk:7,turn:1.7,r:0.9},mc:{max:40,acc:7,brk:10,turn:1.4,r:1.1},car:{max:38,acc:4.4,brk:9,turn:1,r:1.2},bus:{max:22,acc:2.2,brk:7,turn:0.8,r:1.6},boat:{max:15,acc:2.8,brk:2.5,turn:0.8,r:2}};
// top speeds in m/s (x3.6 = km/h): speedboat 140, jet ski 100, Stridsbåt 90 180; max sits a little above top so the boat really gets there
const SPEC2={speed:{max:41.5,top:38.9,acc:15,brk:4,turn:1,r:2.2},jetski:{max:29.8,top:27.8,acc:22,brk:5,turn:1.5,r:1.1},cb90:{max:53.5,top:50,acc:12,brk:5.5,turn:0.9,r:3.5},boxster:{max:59,top:55.6,acc:7.2,brk:11,turn:1.05,r:1.2},quad:{max:36,top:33.34,acc:14,brk:10,turn:1.45,r:1.0}};
const VNAME2={speed:['Snabbåt','Speedboat'],jetski:['Vattenskoter','Jet ski'],cb90:['Kustbevakningen','Coast guard'],quad:['Fyrhjuling','Quad bike']};
function boatKind(v,k,r){v.kind2=k;v.spec=SPEC2[k];if(k==='speed'){v.model=pick(['Draco 2000','Coronet 21','Fletcher Arrowflyte','Windy 22'],r);v.col=pick([0xc0281e,0x1a3a7a,0x1a1a1c,0x2a7a8a],r);v.max=80;v.fuel=20+Math.round(r()*50)}
  else if(k==='jetski'){v.model=pick(['Yamaha WaveRunner III','Kawasaki 750SX','Sea-Doo XP'],r);v.col=pick([0x2a6ad0,0xe8c020,0x30a040,0xd02a6a],r);v.max=40;v.fuel=10+Math.round(r()*25);v.noRadio=true}
  else{v.model='Stridsbåt 90';v.col=0x5d646a;v.max=400;v.fuel=300;v.noRadio=false}return v}
const VNAME={car:['Bil','Car'],bike:['Cykel','Bicycle'],skate:['Skateboard','Skateboard'],moped:['Moped','Moped'],mc:['Motorcykel','Motorcycle'],boat:['Motorbåt','Motorboat']};
const vehName=v=>v.model==='Eka'?tr('Roddbåt (Eka)','Rowing boat (Eka)'):v.kind2?(v.kind2==='cb90'?tr('Kustbevakningens Stridsbåt 90','the coast guard\'s Combat Boat 90'):`${tx(VNAME2[v.kind2])} (${v.model})`):v.type==='car'?v.model:v.type==='mc'||v.type==='moped'||v.type==='boat'?`${tx(VNAME[v.type])} (${v.model})`:tx(VNAME[v.type]);
const MC_MODELS=['Honda CB750','Yamaha XJ600','Kawasaki GPZ500','Suzuki GS500','Husqvarna 510'],MOPED_MODELS=['Vespa PK 50','Vespa PX 125','Vespa Primavera','Vespa PK 50 XL','Puch Dakota','Puch Maxi','Honda MT5','Yamaha FS1'],BOAT_MODELS=['Ryds 435','Uttern S45','Crescent 440','Ockelbo B17','Fjordling'];
let VEH=[],CANS=[],POIS=[],FERRIES=[],HOME=null,START=null;
const vGrid=new Map(),cGrid=new Map();
function vAdd(v){const k=gk(Math.floor(v.x/64),Math.floor(v.y/64));let a=vGrid.get(k);if(!a){a=[];vGrid.set(k,a)}a.push(v);v.gk=k}
function vRemove(v){const a=vGrid.get(v.gk);if(a){const i=a.indexOf(v);if(i>=0)a.splice(i,1)}}
function vNear(x,y,r){const out=[];for(let i=Math.floor((x-r)/64);i<=Math.floor((x+r)/64);i++)for(let j=Math.floor((y-r)/64);j<=Math.floor((y+r)/64);j++){const a=vGrid.get(gk(i,j));if(a)for(const v of a)if(Math.hypot(v.x-x,v.y-y)<r)out.push(v)}return out}
function makeVeh(type,x,y,a,r){const v={type,x,y,a,spd:0,h:0,mesh:null,own:false,taken:false};
  if(type==='car'){v.model=pick(CAR_LIST,r);v.col=pick(CAR_COLS,r);v.max=60;v.fuel=12+Math.round(r()*40)}else if(type==='mc'){v.model=pick(MC_MODELS,r);v.col=pick([0x8a1a14,0x1a1a1c,0x2c4a8a,0xd8d0c0],r);v.max=18;v.fuel=6+Math.round(r()*10)}
  else if(type==='moped'){v.model=pick(MOPED_MODELS,r);v.col=/^Vespa/.test(v.model)?pick([0xa8c8b8,0xe8e0c8,0xb8261e,0x7a9ac0,0xd8c060,0x3a5a7a],r):pick([0xd04a20,0x2a6a3a,0xe0c020,0x2c4a8a,0x8a1a14],r);v.max=6;v.fuel=2+Math.round(r()*4)}else if(type==='boat'){v.model=pick(BOAT_MODELS,r);v.col=pick([0xf2f0ea,0xe8e4d8,0x2a3c5a,0x8a2a22],r);v.max=25;v.fuel=8+Math.round(r()*16)}
  else{v.model='';v.col=pick([0x2a5a9a,0xb82020,0x1c1c1c,0x3a7a3a,0xe0d8c0,0x8a6aa0],r);v.max=0;v.fuel=0}return v}

// ---------- populate the world ----------
function populate(){const r=mulberry32(1994);
  // home: Skarpövägen 10 sits near the start of Skarpövägen on the Skarpö side of the bridge
  const tgt={x:760,y:-380};let best=null,bd=1e9;for(const b of BLD){if(b.area<70||b.area>260||b.type==='shed'||b.type==='garage')continue;const d=Math.hypot(b.cx-tgt.x,b.cy-tgt.y);if(d>220)continue;const nr=nearRoad(b.cx,b.cy,45,rd=>rd.name==='Skarpövägen');if(!nr)continue;const s=d+nr.d*2;if(s<bd){bd=s;best={b,nr}}}
  if(!best){for(const b of BLD){if(b.area<60)continue;const d=Math.hypot(b.cx-tgt.x,b.cy-tgt.y);if(d<bd){bd=d;best={b,nr:nearRoad(b.cx,b.cy,80,DRIVEF)}}}}
  HOME=best.b;HOME.home=true;const nr=best.nr;
  {const dx=nr.x-HOME.cx,dy=nr.y-HOME.cy,L=Math.hypot(dx,dy)||1;const ux=dx/L,uy=dy/L;let t=Math.sqrt(HOME.area)*0.6;while(buildingAt(HOME.cx+ux*t,HOME.cy+uy*t,0.8)&&t<40)t+=0.5;
    START={x:HOME.cx+ux*(t+1.2),y:HOME.cy+uy*(t+1.2),a:Math.atan2(uy,ux)};
    const cx=HOME.cx+ux*(t+5)+(-uy)*3.2,cy=HOME.cy+uy*(t+5)+ux*3.2;let oa=nr.a;{const fx=cx+Math.cos(oa)*8,fy=cy+Math.sin(oa)*8;if(buildingAt(fx,fy,1.2)||(nearRoad(fx,fy,10,DRIVEF)||{d:99}).d>9)oa+=Math.PI}const own=makeVeh('car',cx,cy,oa,r);own.model='Volvo 240 kombi';own.col=0x1f3358;own.own=true;own.fuel=48;VEH.push(own);
    const bk=makeVeh('bike',START.x-uy*2.2,START.y+ux*2.2,Math.atan2(uy,ux)+Math.PI/2,r);bk.own=true;bk.col=0xb82020;VEH.push(bk)}
  // parked vehicles by houses
  for(const b of BLD){if(b===HOME||b.area<55||b.area>320)continue;const st=b.type;if(/shed|garage|industrial|retail/.test(st))continue;const rr=hash2(b.i,1,77);if(rr>0.5)continue;
    const nr=nearRoad(b.cx,b.cy,32,DRIVEF);if(!nr)continue;const dx=b.cx-nr.x,dy=b.cy-nr.y,L=Math.hypot(dx,dy)||1;const ux=dx/L,uy=dy/L;const rx=mulberry32(b.seed);
    const kind=rr<0.3?'car':rr<0.37?'bike':rr<0.43?'moped':rr<0.465?'mc':'skate';
    let ok=false,x,y;for(const off of [nr.rd.hw+3.2,nr.rd.hw+4.5,nr.rd.hw+2.4]){x=nr.x+ux*off+(-uy)*(rx()*4-2);y=nr.y+uy*off+ux*(rx()*4-2);if(!buildingAt(x,y,kind==='car'?2.2:0.8)&&groundAt(x,y)>0.5){ok=true;break}}
    if(!ok)continue;const a=kind==='car'?Math.atan2(uy,ux)+(rx()<0.5?0:Math.PI):Math.atan2(uy,ux)+Math.PI/2;VEH.push(makeVeh(kind,x,y,a,rx))}
  // Söderhamnen: a row of cars parked nose to the quay railing, between the bus platform and the water
  {const rx=mulberry32(4242);const A=[139,66],B=[125,114];const L=Math.hypot(B[0]-A[0],B[1]-A[1]);const ux=(B[0]-A[0])/L,uy=(B[1]-A[1])/L;let nx=-uy,ny=ux;if(nx<0){nx=-nx;ny=-ny}
    for(let t=3;t<L-2;t+=2.7){if(rx()<0.28)continue;const px=A[0]+ux*t,py=A[1]+uy*t;let e=null;for(let d=4;d<30;d+=0.5)if(groundAt(px+nx*d,py+ny*d)<0){e=d;break}if(e===null)continue;
      const c=e-3.3;if(c-2.3<6.5)continue;const x=px+nx*c,y=py+ny*c;if(buildingAt(x,y,1.2))continue;VEH.push(makeVeh('car',x,y,Math.atan2(ny,nx)+(rx()<0.3?Math.PI:0),rx))}}
  // cars at the supermarkets and the fuel stations
  for(const s of [...SHOPS.filter(s=>s.type==='supermarket'),...FUELS]){const rx=mulberry32(hashStr(s.name0||s.name));let n=0;for(let k=0;k<60&&n<6;k++){const a=rx()*TAU,d=10+rx()*40;const x=s.x+Math.cos(a)*d,y=s.y+Math.sin(a)*d;if(buildingAt(x,y,2.5))continue;const nr=nearRoad(x,y,8,DRIVEF);if(!nr||nr.d<1.2)continue;if(groundAt(x,y)<0.5)continue;if(vNear(x,y,5).length||VEH.some(v=>Math.hypot(v.x-x,v.y-y)<5))continue;VEH.push(makeVeh('car',x,y,nr.a+Math.PI/2+(rx()<0.5?0:Math.PI),rx));n++}
    for(let k=0;k<3;k++){const a=rx()*TAU;const x=s.x+Math.cos(a)*9,y=s.y+Math.sin(a)*9;if(!buildingAt(x,y,0.8)&&groundAt(x,y)>0.5)VEH.push(makeVeh(k===2?'skate':'bike',x,y,a,rx))}}
  // boats moored along the jetties
  for(const pr of PIERS){if(pr.closed||pr.len<7)continue;const rr=hash2(pr.i,3,5);if(rr>(pr.gen?0.28:0.5))continue;const rx=mulberry32(pr.i*31+7);const cum=[0];const p=pr.pts;for(let k=1;k<pr.n;k++)cum.push(cum[k-1]+Math.hypot(p[2*k]-p[2*k-2],p[2*k+1]-p[2*k-1]));
    const q=ptAlong(p,cum,pr.len*(0.55+rx()*0.4));const sd=rx()<0.5?1:-1;const nx=-Math.sin(q[2])*sd,ny=Math.cos(q[2])*sd;const x=q[0]+nx*(pr.hw+1.2),y=q[1]+ny*(pr.hw+1.2);if(groundAt(x,y)>-0.7||onPier(x,y))continue;const bv=makeVeh('boat',x,y,q[2]+(rx()<0.5?0:Math.PI),rx);VEH.push(bv)}
  // fifteen speedboats and ten jet skis tucked away at private jetties, spread as far apart as possible and none close to home
  {const rx=mulberry32(9090);const ferD=(x,y)=>{let d=1e9;for(const f of FERRIES)for(let i=0;i+3<f.pts.length;i+=2)d=Math.min(d,segDist(x,y,f.pts[i],f.pts[i+1],f.pts[i+2],f.pts[i+3])[0]);return d};
    const C=[];for(const pr of PIERS){if(pr.closed||pr.len<5||pr.own)continue;const p=pr.pts,n=pr.n;const ex=p[2*n-2],ey=p[2*n-1],a=Math.atan2(ey-p[2*n-3],ex-p[2*n-4]);if(Math.hypot(ex-START.x,ey-START.y)<700)continue;
      for(const sd of [1,-1]){const x=ex-Math.cos(a)*1.5-Math.sin(a)*sd*(pr.hw+1),y=ey-Math.sin(a)*1.5+Math.cos(a)*sd*(pr.hw+1);if(groundAt(x,y)<-0.6&&!onPier(x,y)&&ferD(x,y)>45&&!VEH.some(v=>Math.hypot(v.x-x,v.y-y)<6)){C.push({x,y,a});break}}}
    const dm=C.map(c=>Math.hypot(c.x-START.x,c.y-START.y)*0.6),got=[];
    for(let k=0;k<25&&C.length;k++){let bi=0;for(let i=1;i<C.length;i++)if(dm[i]>dm[bi])bi=i;const c=C[bi];got.push(c);for(let i=0;i<C.length;i++)dm[i]=Math.min(dm[i],Math.hypot(C[i].x-c.x,C[i].y-c.y))}
    got.forEach((c,i)=>VEH.push(boatKind(makeVeh('boat',c.x,c.y,c.a,rx),i%5===1||i%5===3?'jetski':'speed',rx)));
    // the coast guard's Stridsbåt 90, moored along the shore at x 5116, y 374
    {const x=5116,y=374,gx=groundAt(x+3,y)-groundAt(x-3,y),gy=groundAt(x,y+3)-groundAt(x,y-3);VEH.push(boatKind(makeVeh('boat',x,y,Math.atan2(gx,-gy),rx),'cb90',rx))}
    // Jonas: an extra speedboat and a jet ski at the Badholmen pontoon (the 17 m jetty on the islet's north side)
    {const ax=851.2,ay=372.2,bx2=859.7,by=357.8,L=Math.hypot(bx2-ax,by-ay),ux=(bx2-ax)/L,uy=(by-ay)/L,nx=-uy,ny=ux;const a=Math.atan2(uy,ux);
      for(const [k,off,tries] of [['speed',2.75,[11,9,13,7]],['jetski',2.1,[5,7,3,9,13]]]){let done=false;for(const sd of [1,-1])for(const t of tries){if(done)break;const x=ax+ux*t+nx*sd*off,y=ay+uy*t+ny*sd*off;
        if(groundAt(x,y)>-0.6||onPier(x,y)||VEH.some(v=>Math.hypot(v.x-x,v.y-y)<(k==='speed'?5.5:3.5)))continue;VEH.push(boatKind(makeVeh('boat',x,y,a+(k==='jetski'?Math.PI:0),rx),k,rx));done=true}}}}

  // empty SL buses parked at the real end stops
  for(const nm of ['Västerhamnsplan','Rindö hamn','Rindö smedja','Vaxholm kyrka']){const st=BUSSTOPS.find(b=>b.name===nm);if(!st)continue;const rx=mulberry32(hashStr(nm));let done=false;
    for(let k=0;k<80&&!done;k++){const a=rx()*TAU,d=8+rx()*30;const x=st.x+Math.cos(a)*d,y=st.y+Math.sin(a)*d;const nr=nearRoad(x,y,10,DRIVEF);if(!nr||nr.d>3||nr.rd.bridge)continue;const ca=Math.cos(nr.a),sa=Math.sin(nr.a);let ok=true;
      for(let t=-6;t<=6;t+=2){if(buildingAt(x+ca*t,y+sa*t,1.6)||groundAt(x+ca*t,y+sa*t)<0.4||!nearRoad(x+ca*t,y+sa*t,6,DRIVEF)){ok=false;break}}if(!ok||VEH.some(v=>Math.hypot(v.x-x,v.y-y)<9))continue;
      const v=makeVeh('car',x,y,nr.a,rx);v.model='Scania CN112 (SL)';v.big=true;v.col=0xb8261e;v.fuel=150;v.max=200;VEH.push(v);done=true}}
  // a deep red Porsche Boxster parked at x -904, y 28; 200 km/h
  {const rx=mulberry32(986),x=-904,y=28;const nr=nearRoad(x,y,30,DRIVEF);const v=makeVeh('car',x,y,nr?nr.a:0,rx);v.model='Porsche Boxster';v.col=0x8a0c14;v.spec=SPEC2.boxster;v.fuel=48;v.max=64;VEH.push(v)}
  // a sport quad parked in the Bogesund forest at x -3372, y 1647; very quick off the line, 120 km/h
  {const rx=mulberry32(4120),x=-3372,y=1647;const nr=nearRoad(x,y,60,null);const v=makeVeh('mc',x,y,nr?nr.a:0.6,rx);v.model='Yamaha Banshee 350';v.kind2='quad';v.col=0x1d4fb0;v.spec=SPEC2.quad;v.fuel=9;v.max=10;VEH.push(v)}
  // nothing parked may sit inside a building's margin, or it can never be moved: nudge it to the nearest free spot nearby
  for(let i=VEH.length-1;i>=0;i--){const v=VEH[i];if(v.type==='boat'||v.big)continue;const r=(v.type==='car'?1.3:(SPEC[v.type]||{}).r||0.8)+0.35;if(!buildingAt(v.x,v.y,r))continue;const g0=groundAt(v.x,v.y);let ok=false;
    for(let d=0.5;d<=9&&!ok;d+=0.5)for(let k=0;k<16;k++){const a=k/16*TAU;const x=v.x+Math.cos(a)*d,y=v.y+Math.sin(a)*d;const g1=groundAt(x,y);if(buildingAt(x,y,r)||g1<0.3||Math.abs(g1-g0)>0.8||VEH.some(o=>o!==v&&Math.hypot(o.x-x,o.y-y)<2.5))continue;v.x=x;v.y=y;ok=true;break}
    if(!ok)VEH.splice(i,1)}
  VEH.forEach(vAdd);
  // cans by the roads
  for(const rd of ROADS){if(rd.bridge||rd.tunnel||rd.rank<1)continue;const p=rd.pts,n=p.length>>1;const cum=[0];for(let k=1;k<n;k++)cum.push(cum[k-1]+Math.hypot(p[2*k]-p[2*k-2],p[2*k+1]-p[2*k-1]));const rx=mulberry32(rd.i*7919+3);
    for(let d=40+rx()*160;d<rd.len;d+=90+rx()*240){const q=ptAlong(p,cum,d);const sd=rx()<0.5?1:-1;const x=q[0]-Math.sin(q[2])*(rd.hw+0.5+rx()*1.2)*sd,y=q[1]+Math.cos(q[2])*(rd.hw+0.5+rx()*1.2)*sd;if(buildingAt(x,y,0.3)||groundAt(x,y)<0.3)continue;
      const c={x,y,a:rx()*TAU,col:Math.floor(rx()*5),got:false};CANS.push(c);const k=gk(Math.floor(x/64),Math.floor(y/64));let a=cGrid.get(k);if(!a){a=[];cGrid.set(k,a)}a.push(c)}}
  // points of interest
  for(const s of SHOPS){let kind='shop',brand='';if(/^ICA/i.test(s.name)){kind='super';brand='ICA'}else if(/^Coop/i.test(s.name)){kind='super';brand='Coop'}else if(s.type==='supermarket'||s.type==='convenience')kind='lanthandel';else if(s.type==='alcohol')kind='systemet';else if(/bakery|coffee|chocolate|deli/.test(s.type))kind='cafe';
    POIS.push({kind,brand,name:s.name||tx(s.type==='hairdresser'?['Frisören','The hairdresser']:s.type==='florist'?['Blomsteraffären','The florist']:['Butik','Shop']),type:s.type,x:s.x,y:s.y,r:kind==='super'?18:12})}
  addExtraPOIs();
  for(const f of FUELS)POIS.push({kind:'fuel',brand:/preem/i.test(f.name)?'Preem':/circle|statoil/i.test(f.name)?'Statoil':'Q8',name:f.name,x:f.x,y:f.y,r:16});
  for(const c of CHURCH)POIS.push({kind:'church',name:c.name,x:c.x,y:c.y,r:22});
  {const seen=[];for(const b of BUSSTOPS){if(seen.some(q=>q.name===b.name&&Math.hypot(q.x-b.x,q.y-b.y)<80))continue;const q={kind:'bus',name:b.name,x:b.x,y:b.y,r:10};seen.push(q);POIS.push(q)}}
  {const seen=[];for(const t of TERMS){if(/Färjeläget/i.test(t.name))continue;if(seen.some(q=>q.name===t.name&&Math.hypot(q.x-t.x,q.y-t.y)<150))continue;const q={kind:'pier',name:t.name,x:t.x,y:t.y,r:22};seen.push(q);POIS.push(q)}}
  POIS.push({kind:'home',name:tx(['Hemma','Home']),x:START.x,y:START.y,r:5});
}
function buildPOIMeshes(){for(const p of POIS){let m=null;
    if(p.kind==='super')m=p.brand==='ICA'?makePylon(['ICA'],'#f4f2ee','#d0241c'):makePylon(['Coop'],'#0a5a3a','#ffffff');
    else if(p.kind==='fuel')m=p.brand==='Preem'?makeFuelStation():p.brand==='Q8'?makePylon(['Q8'],'#1a3a7a','#f2c400'):makePylon(['Statoil'],'#f4f2ee','#1a3a7a');
    else if(p.kind==='boatfuel')m=makeBoatFuel();else if(p.kind==='restaurant')m=makeSignPost(p.name);
    else if(p.kind==='bus'){m=new THREE.Group();m.add(bx(0.08,2.6,0.08,mat(0x707274),0,1.3,0));const s=makeSign(['H'],'#f2c400','#1a3a7a',0.5,0.5);s.position.set(0,2.6,0);m.add(s)}
    if(!m)continue;let x=p.x,y=p.y;if(p.kind==='super'||p.kind==='fuel'){const nr=nearRoad(p.x,p.y,60,DRIVEF);if(nr){const dx=p.x-nr.x,dy=p.y-nr.y,L=Math.hypot(dx,dy)||1;x=nr.x+dx/L*(nr.rd.hw+2);y=nr.y+dy/L*(nr.rd.hw+2);if(buildingAt(x,y,0.4)){x=nr.x+dx/L*(nr.rd.hw+1);y=nr.y+dy/L*(nr.rd.hw+1)}m.rotation.y=-nr.a;if(m.userData.side){const sd=(dx/L)*-Math.sin(nr.a)+(dy/L)*Math.cos(nr.a);if(sd<0)m.rotation.y+=Math.PI}}}
    if(p.kind==='boatfuel'){p.x=m.position.x;p.y=m.position.z;scene.add(m);continue}
    m.position.set(x,groundAt(x,y),y);m.traverse(o=>{if(o.isMesh)o.castShadow=true});scene.add(m)}}

// ---------- road graph (buses) and sea graph (boats) ----------
class Heap{constructor(){this.a=[]}push(d,n){const a=this.a;a.push([d,n]);let i=a.length-1;while(i>0){const p=(i-1)>>1;if(a[p][0]<=a[i][0])break;[a[p],a[i]]=[a[i],a[p]];i=p}}pop(){const a=this.a;const top=a[0];const last=a.pop();if(a.length){a[0]=last;let i=0;for(;;){const l=2*i+1,r=l+1;let m=i;if(l<a.length&&a[l][0]<a[m][0])m=l;if(r<a.length&&a[r][0]<a[m][0])m=r;if(m===i)break;[a[m],a[i]]=[a[i],a[m]];i=m}}return top}get size(){return this.a.length}}
function makeGraph(){return {key:new Map(),X:[],Y:[],adj:[]}}
function gNode(G,x,y){const k=Math.round(x*2)+','+Math.round(y*2);let id=G.key.get(k);if(id==null){id=G.X.length;G.key.set(k,id);G.X.push(x);G.Y.push(y);G.adj.push([])}return id}
function gEdge(G,a,b,w){if(a===b)return;const d=Math.hypot(G.X[a]-G.X[b],G.Y[a]-G.Y[b])*(w||1);G.adj[a].push(b,d);G.adj[b].push(a,d)}
function gNearest(G,x,y,maxd){let best=-1,bd=maxd;for(let i=0;i<G.X.length;i++){const d=Math.hypot(G.X[i]-x,G.Y[i]-y);if(d<bd){bd=d;best=i}}return best}
function dijkstra(G,src){const n=G.X.length;const dist=new Float64Array(n).fill(Infinity),prev=new Int32Array(n).fill(-1);dist[src]=0;const h=new Heap();h.push(0,src);
  while(h.size){const [d,u]=h.pop();if(d>dist[u])continue;const A=G.adj[u];for(let k=0;k<A.length;k+=2){const v=A[k],nd=d+A[k+1];if(nd<dist[v]){dist[v]=nd;prev[v]=u;h.push(nd,v)}}}return {dist,prev}}
function gPath(G,res,dst){if(!isFinite(res.dist[dst]))return null;const ids=[];for(let v=dst;v!==-1;v=res.prev[v])ids.push(v);ids.reverse();const pts=new Float32Array(ids.length*2);ids.forEach((v,i)=>{pts[2*i]=G.X[v];pts[2*i+1]=G.Y[v]});const cum=[0];for(let i=1;i<ids.length;i++)cum.push(cum[i-1]+Math.hypot(pts[2*i]-pts[2*i-2],pts[2*i+1]-pts[2*i-1]));return {pts,cum,len:cum[cum.length-1]}}
let RGRAPH=null,SGRAPH=null;
function buildGraphs(){const G=makeGraph();
  for(const rd of ROADS){if(!rd.drive)continue;const p=rd.pts,n=p.length>>1;const w=rd.rank>=6?1:rd.rank>=4?1.3:rd.type==='track'?3:1.8;let prev=gNode(G,p[0],p[1]);rd.n0=prev;for(let k=1;k<n;k++){const id=gNode(G,p[2*k],p[2*k+1]);gEdge(G,prev,id,w);prev=id}rd.n1=prev}
  // join loose ends onto the road they touch (simplified geometry can drop shared nodes)
  for(const rd of ROADS){if(!rd.drive)continue;for(const [id,x,y] of [[rd.n0,rd.pts[0],rd.pts[1]],[rd.n1,rd.pts[rd.pts.length-2],rd.pts[rd.pts.length-1]]]){if(G.adj[id].length>2)continue;const nr=nearRoad(x,y,4,o=>o.drive&&o!==rd);if(!nr)continue;const q=gNode(G,nr.x,nr.y);const p=nr.rd.pts,k=nr.seg*2;gEdge(G,q,gNode(G,p[k],p[k+1]));gEdge(G,q,gNode(G,p[k+2],p[k+3]));gEdge(G,id,q)}}
  RGRAPH=G;
  const B=makeGraph();const ends=[];for(const f of FERRYL){if(f.car)continue;const p=f.pts,n=p.length>>1;let prev=gNode(B,p[0],p[1]);ends.push([prev,f]);for(let k=1;k<n;k++){const id=gNode(B,p[2*k],p[2*k+1]);gEdge(B,prev,id);prev=id}ends.push([prev,f])}
  for(const [id,f] of ends){const x=B.X[id],y=B.Y[id];for(let j=0;j<B.X.length;j++){if(j===id)continue;const d=Math.hypot(B.X[j]-x,B.Y[j]-y);if(d<70)gEdge(B,id,j,1.5)}}
  SGRAPH=B;
  for(const p of POIS){if(p.kind==='bus')p.node=gNearest(RGRAPH,p.x,p.y,70);else if(p.kind==='pier')p.node=gNearest(SGRAPH,p.x,p.y,160)}}

// ---------- car ferries (physical, they run back and forth all day) ----------
function buildFerries(){const by=new Map();for(const f of FERRYL){if(!f.car||!/leden$/i.test(f.name))continue;const o=by.get(f.name);if(!o||f.len>o.len)by.set(f.name,f)}
  for(const [name,f] of by){if(f.len<120)continue;const p=f.pts,n=p.length>>1;const cum=[0];for(let k=1;k<n;k++)cum.push(cum[k-1]+Math.hypot(p[2*k]-p[2*k-2],p[2*k+1]-p[2*k-1]));
    const mesh=makeFerryMesh(name);const L=mesh.userData.L;const F={name,pts:p,cum,L:cum[n-1],len:L,W:mesh.userData.W,mesh,s:L/2-1,dir:1,dwell:10+hash2(n,1,1)*20,x:0,y:0,a:0,deckY:1.1,v:0};
    const q0=ptAlong(p,cum,0),q1=ptAlong(p,cum,F.L);F.endA=nearRoad(q0[0],q0[1],80,DRIVEF);F.endB=nearRoad(q1[0],q1[1],80,DRIVEF);F.nameA=placeName(q0[0],q0[1]);F.nameB=placeName(q1[0],q1[1]);
    poseFerry(F);scene.add(mesh);FERRIES.push(F)}}
function poseFerry(F){const p=F.pts,cum=F.cum;const s0=clamp(F.s-6,0,F.L),s1=clamp(F.s+6,0,F.L);const a=ptAlong(p,cum,s0),b=ptAlong(p,cum,s1),c=ptAlong(p,cum,F.s);F.x=c[0];F.y=c[1];F.a=Math.atan2(b[1]-a[1],b[0]-a[0]);
  F.mesh.position.set(F.x,0.15+Math.sin(CLOCK.t*0.7+F.L)*0.04,F.y);F.mesh.rotation.y=-F.a}
function ferryDeckAt(x,y){for(const F of FERRIES){const dx=x-F.x,dy=y-F.y;if(Math.abs(dx)>40||Math.abs(dy)>40)continue;const ca=Math.cos(F.a),sa=Math.sin(F.a);const lx=dx*ca+dy*sa,ly=-dx*sa+dy*ca;if(Math.abs(lx)<F.len/2+2.4&&Math.abs(ly)<F.W/2-0.7)return F}return null}
function updateFerries(dt){for(const F of FERRIES){const ox=F.x,oy=F.y,oa=F.a;const lo=F.len/2-1,hi=F.L-F.len/2+1;
    if(F.dwell>0){F.dwell-=dt;F.v=0}else{const remain=F.dir>0?hi-F.s:F.s-lo;const vmax=6.5;F.v=Math.min(vmax,F.v+0.5*dt,Math.sqrt(Math.max(0,remain)*1.0)+0.3);F.s+=F.dir*F.v*dt;if((F.dir>0&&F.s>=hi)||(F.dir<0&&F.s<=lo)){F.s=clamp(F.s,lo,hi);F.dir=-F.dir;F.dwell=30}}
    poseFerry(F);const da=F.a-oa;if(F.x===ox&&F.y===oy&&da===0)continue;
    // carry whatever stands on the deck
    const carry=o=>{const dx=o.x-ox,dy=o.y-oy;const ca=Math.cos(oa),sa=Math.sin(oa);const lx=dx*ca+dy*sa,ly=-dx*sa+dy*ca;if(Math.abs(lx)>F.len/2+0.5||Math.abs(ly)>F.W/2)return false;const cb=Math.cos(F.a),sb=Math.sin(F.a);o.x=F.x+lx*cb-ly*sb;o.y=F.y+lx*sb+ly*cb;o.a+=da;return true};
    if(!S.ride&&P.mode!=='boat')carry(P);for(const v of vNear(ox,oy,32)){vRemove(v);carry(v);vAdd(v);placeVeh(v)}}}
function placeName(x,y){let best=null,bd=1e9;for(const p of PLACES){const d=Math.hypot(p.x-x,p.y-y);if(d<bd){bd=d;best=p}}for(const t of TERMS){const d=Math.hypot(t.x-x,t.y-y)*0.8;if(d<bd){bd=d;best=t}}return best?best.name.replace(/^Färjeläget /,''):''}

// ---------- vehicle meshes near the player ----------
function vehMesh(v){if(v.big)return makeParkedBus();if(v.model&&/Flamingo/.test(v.model))return makeFlamingo();if(v.model==='Eka')return makeEka();if(v.model==='Porsche Boxster')return makeBoxsterMesh(v.col);if(v.kind2==='quad')return makeQuadMesh(v.col);if(v.type==='car')return makeCarMesh(v.model,v.col,v);if(v.kind2==='speed')return makeSpeedboatMesh(v.col);if(v.kind2==='jetski')return makeJetskiMesh(v.col);if(v.kind2==='cb90')return makeCB90Mesh();if(v.type==='boat')return makeBoatMesh(v.col,v.model);return makeBikeMesh(v.type,v.col,v.model,v)}
function placeVeh(v){if(!v.mesh)return;let h;if(v.type==='boat')h=0.05+Math.sin(CLOCK.t*1.3+v.x)*0.04;else h=surfAt(v.x,v.y,v.h||groundAt(v.x,v.y)+0.5);v.h=h;v.mesh.position.set(v.x,h,v.y);v.mesh.rotation.y=-v.a;
  if(v.type==='bike'&&!v.ridden){v.mesh.rotation.x=0.22}else if(v.type==='bike')v.mesh.rotation.x=0}
let vehT=0;function updateVehMeshes(){for(const [k,a] of vGrid)for(const v of a){const d=Math.hypot(v.x-P.x,v.y-P.y);if(d<380&&!v.mesh){v.mesh=vehMesh(v);scene.add(v.mesh);placeVeh(v)}else if(d>460&&v.mesh){scene.remove(v.mesh);v.mesh.traverse(o=>{if(o.geometry)o.geometry.dispose()});v.mesh=null}}}
// cans: one instanced mesh with the cans near the player
const CAN_COLS=[0xc8ccd2,0xc43b2b,0x2a62b8,0xd8b22a,0x3a8a4a];let canMesh=null;
const CAN_GLOW_UNI={uTime:{value:0}};let canBeam=null;
const M_CANBEAM=new THREE.ShaderMaterial({uniforms:CAN_GLOW_UNI,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false,
  vertexShader:`varying float vH;varying vec3 vW;void main(){vH=position.y;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*modelViewMatrix*w;}`,
  fragmentShader:`uniform float uTime;varying float vH;varying vec3 vW;void main(){float p=0.75+0.25*sin(uTime*3.+vW.x*0.7+vW.z*0.3);float a=pow(1.-clamp(vH/2.4,0.,1.),1.6)*p;gl_FragColor=vec4(vec3(0.55,1.0,0.45)*a*0.9,1.);}`});
function updateCanMesh(){if(!canMesh){const g=new THREE.CylinderGeometry(0.033,0.033,0.118,12);g.rotateZ(Math.PI/2);canMesh=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({roughness:0.25,metalness:0.8,emissive:0x2a4a20,emissiveIntensity:0.6}),400);canMesh.frustumCulled=false;scene.add(canMesh);HIDE_IN_REFL.push(canMesh);
    const bg=new THREE.CylinderGeometry(0.05,0.3,2.4,10,1,true);bg.translate(0,1.2,0);canBeam=new THREE.InstancedMesh(bg,M_CANBEAM,400);canBeam.frustumCulled=false;canBeam.renderOrder=8;scene.add(canBeam);HIDE_IN_REFL.push(canBeam)}
  let n=0;for(let i=Math.floor((P.x-150)/64);i<=Math.floor((P.x+150)/64);i++)for(let j=Math.floor((P.y-150)/64);j<=Math.floor((P.y+150)/64);j++){const a=cGrid.get(gk(i,j));if(!a)continue;for(const c of a){if(c.got||n>=400)continue;_q.setFromAxisAngle(_yA,c.a);// v58: on quays and jetties the can lies on the deck, not in the ground under it
    if(c.gy==null){let g=groundAt(c.x,c.y);if(onPier(c.x,c.y))g=Math.max(g,PIER_H);if(typeof quayFill38==='function'){}if(typeof rlLiftAt58==='function')g+=rlLiftAt58(c.x,c.y);const sf=surfAt(c.x,c.y,g+0.3);if(sf>g&&sf<g+1.6)g=sf;c.gy=g}const gy=c.gy;_p3.set(c.x,gy+0.065,c.y);_s3.set(1.9,1.9,1.9);_m4.compose(_p3,_q,_s3);canMesh.setMatrixAt(n,_m4);_p3.set(c.x,gy,c.y);_s3.set(1,1,1);_m4.compose(_p3,_q,_s3);canBeam.setMatrixAt(n,_m4);_col.set(CAN_COLS[c.col]);canMesh.setColorAt(n,_col);n++}}
  canMesh.count=n;canMesh.instanceMatrix.needsUpdate=true;canBeam.count=n;canBeam.instanceMatrix.needsUpdate=true;if(canMesh.instanceColor)canMesh.instanceColor.needsUpdate=true}

// ================= Waxholm boats on their real routes =================
// Each boat shuttles along a line of real piers. The path between two piers is cut
// from the OSM ferry route that passes both, so the boats follow the real fairways.
const WAX=[];
const WAX_LINES=[
  {name:'Kastellet',small:true,stops:['Vaxholm',{name:'Kastellet',x:489,y:37}]},
  {name:'Waxholm I',stops:['Vaxholm','Rindö västra','Rindöbaden','Norra Tynningö']},
  {name:'Waxholm II',stops:['Vaxholm','Norra Tynningö','Norehill','Ramsöberg','Knutsholmen']},
  {name:'Waxholm III',stops:['Vaxholm','Höganäs','Karlsudd','Edlunda','Granholmen']},
  {name:'Vånö',stops:['Vaxholm','Edholma','Ytterby brygga','Vikingsborg']},
  {name:'Skarpö',stops:['Vaxholm','Stegesund','Skarpöborg','Lervik']},
  {name:'Norrskär',stops:['Vaxholm',{name:'',x:-3340,y:2620}]}];
function projPoly(p,x,y){let best={d:1e9,s:0},cum=0;for(let k=0;k+3<p.length;k+=2){const ax=p[k],ay=p[k+1],bx=p[k+2],by=p[k+3];const dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy||1e-6;const t=clamp(((x-ax)*dx+(y-ay)*dy)/L2,0,1);const d=Math.hypot(ax+dx*t-x,ay+dy*t-y);const L=Math.sqrt(L2);if(d<best.d)best={d,s:cum+t*L};cum+=L}return best}
function subPoly(p,s0,s1){const cum=[0];for(let k=2;k<p.length;k+=2)cum.push(cum[cum.length-1]+Math.hypot(p[k]-p[k-2],p[k+1]-p[k-1]));const out=[];const a=Math.min(s0,s1),b=Math.max(s0,s1);
  const q0=ptAlong(p,cum,a);out.push(q0[0],q0[1]);for(let i=0;i<cum.length;i++)if(cum[i]>a+0.5&&cum[i]<b-0.5)out.push(p[2*i],p[2*i+1]);const q1=ptAlong(p,cum,b);out.push(q1[0],q1[1]);
  if(s0>s1){const r=[];for(let i=out.length-2;i>=0;i-=2)r.push(out[i],out[i+1]);return r}return out}
function waxLeg(A,B){let best=null;for(const f of FERRYL){if(f.car)continue;for(const a of A.pts)for(const b of B.pts){const pa=projPoly(f.pts,a.x,a.y),pb=projPoly(f.pts,b.x,b.y);if(pa.d>110||pb.d>110)continue;const L=Math.abs(pb.s-pa.s);if(L<60)continue;if(!best||L<best.L)best={L,pts:subPoly(f.pts,pa.s,pb.s)}}}return best}
function buildWaxLines(){for(const ln of WAX_LINES){const stops=[];for(const st of ln.stops){if(typeof st==='string'){const pts=TERMS.filter(t=>t.name===st);if(pts.length)stops.push({name:st,pts})}else stops.push({name:st.name,pts:[{x:st.x,y:st.y}]})}
    if(stops.length<2)continue;const pts=[],S0=[{name:stops[0].name,m:0}];
    for(let i=0;i+1<stops.length;i++){const leg=waxLeg(stops[i],stops[i+1]);if(!leg)break;const lp=leg.pts;
      for(let k=0;k<lp.length;k+=2){if(pts.length&&Math.hypot(lp[k]-pts[pts.length-2],lp[k+1]-pts[pts.length-1])<1)continue;pts.push(lp[k],lp[k+1])}
      S0.push({name:stops[i+1].name,m:pts.length/2-1})}
    if(S0.length<2)continue;const cum=[0];for(let k=2;k<pts.length;k+=2)cum.push(cum[cum.length-1]+Math.hypot(pts[k]-pts[k-2],pts[k+1]-pts[k-1]));const len=cum[cum.length-1];for(const s0 of S0)s0.s=cum[s0.m];
    // re-measure stop positions on the joined path and keep the hull clear of the pier ends
    const half=ln.small?6:13;const st2=S0.map((s,i)=>{let ss=s.s;if(i===0)ss=Math.min(len,half);else if(i===S0.length-1)ss=Math.max(0,len-half);return {name:s.name,s:clamp(ss,0,len),x:0,y:0}});
    for(const s of st2){const q=ptAlong(pts,cum,s.s);s.x=q[0];s.y=q[1]}
    const mesh=makeWaxBoatMesh();if(ln.small)mesh.scale.setScalar(0.45);scene.add(mesh);
    const r=mulberry32(hashStr(ln.name));const B={name:ln.name,small:!!ln.small,pts,cum,len,stops:st2,s:st2[0].s,dir:1,at:0,tgt:1,dwell:5+r()*30,v:0,x:st2[0].x,y:st2[0].y,a:0,mesh};
    // start somewhere along the line so not every boat waits in Vaxholm
    const k=Math.floor(r()*st2.length);B.at=k;B.s=st2[k].s;B.dir=k===st2.length-1?-1:1;WAX.push(B);poseWax(B,0)}}
function poseWax(B,dt){const q=ptAlong(B.pts,B.cum,B.s);const q2=ptAlong(B.pts,B.cum,clamp(B.s+B.dir*10,0,B.len)),q1=ptAlong(B.pts,B.cum,clamp(B.s-B.dir*10,0,B.len));
  const a=Math.atan2(q2[1]-q1[1],q2[0]-q1[0]);if(isFinite(a)&&(q2[0]!==q1[0]||q2[1]!==q1[1]))B.a=dt?B.a+angDiff(B.a,a)*Math.min(1,dt*0.8):a;B.x=q[0];B.y=q[1];
  B.mesh.position.set(B.x,0.05+Math.sin(CLOCK.t*0.9+B.len)*0.06,B.y);B.mesh.rotation.y=-B.a;B.mesh.rotation.z=Math.sin(CLOCK.t*0.7+B.len)*0.012}
function updateWax(dt){for(const B of WAX){
  if(B.dwell>0){B.dwell-=dt;B.v=0;if(B.dwell<=0){if(B.at+B.dir<0||B.at+B.dir>=B.stops.length)B.dir=-B.dir;B.tgt=B.at+B.dir;B.at=-1}}
  else{const T=B.stops[B.tgt];const rem=Math.abs(T.s-B.s);const vmax=B.small?5:8.5;B.v=Math.min(vmax,B.v+0.5*dt,Math.sqrt(rem)*0.7+0.3);
    if(rem<=B.v*dt+0.05){B.s=T.s;B.at=B.tgt;B.v=0;B.dwell=T.name?(B.small?14:22):45}else B.s+=Math.sign(T.s-B.s)*B.v*dt}
  poseWax(B,dt)}}
function waxStopNear(B,x,y,r){let bi=-1,bd=r;B.stops.forEach((s,i)=>{if(!s.name)return;const t=TERMS.filter(t=>t.name===s.name);for(const p of [s,...t]){const d=Math.hypot(p.x-x,p.y-y);if(d<bd){bd=d;bi=i}}});return bi}

// headlight that lights the road when driving at night
let HEADL=null;function updateHeadlight(){if(!HEADL){HEADL=new THREE.SpotLight(0xfff2d8,0,70,0.55,0.5,1.2);scene.add(HEADL,HEADL.target)}
  const on=P.veh&&P.veh.type!=='bike'&&P.veh.type!=='skate'&&P.veh.type!=='boat'&&(TOD.night||0)>0.25;HEADL.intensity=on?900*(TOD.night):0;
  if(on){const ca=Math.cos(P.a),sa=Math.sin(P.a);HEADL.position.set(P.x+ca*2,P.h+0.8,P.y+sa*2);HEADL.target.position.set(P.x+ca*22,P.h-1,P.y+sa*22);HEADL.target.updateMatrixWorld()}}
