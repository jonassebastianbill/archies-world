
// ================= v28: Lasse's own voice and noises, recorded by Jonas =================
const VOX={buf:{},busy:0,cd:{},idle:0,weird:false,drunkNext:0,fastT:0,fartAt:0};
function voxLoad(k){if(!AC||!VOX_DATA[k])return null;if(VOX.buf[k])return VOX.buf[k];VOX.buf[k]='loading';
  try{const s=atob(VOX_DATA[k]),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);AC.decodeAudioData(u.buffer,d=>{VOX.buf[k]=d},()=>{VOX.buf[k]=null})}catch(e){VOX.buf[k]=null}return null}
function voxPreload(){if(AC)for(const k in VOX_DATA)voxLoad(k)}
// play one of his sounds (or a random one of a list); he never talks over himself unless o.over; o.cd names a cooldown of o.cdT seconds
function vox(k,o){o=o||{};if(Array.isArray(k))k=k[Math.floor(Math.random()*k.length)];if(!AC||!S.playing)return false;const now=AC.currentTime,dl=o.delay||0;
  if(!o.over&&VOX.busy>now+dl)return false;if(o.cd&&VOX.cd[o.cd]>CLOCK.t)return false;const b=voxLoad(k);if(!b||b==='loading')return false;
  const s=AC.createBufferSource();s.buffer=b;const g=AC.createGain();g.gain.value=o.vol||0.9;s.connect(g);g.connect(master);s.start(now+dl);
  if(!o.over)VOX.busy=now+dl+b.duration;if(o.cd)VOX.cd[o.cd]=CLOCK.t+(o.cdT||60);return true}
const voxLen=k=>{const b=VOX.buf[k];return b&&b.duration?b.duration:2};
{const _i=initAudio;initAudio=function(){_i();voxPreload()}}

// getting something: a can is opened (and praised), a drink is poured, a cigarette lit
const VOX_BEER=/^(beer|lattol|galopp)$/,VOX_POUR=/^(vodka|cock_)/,VOX_BIG=/^(hotdog|sandwich|pizza|meat|truffles|toast)$/;
{const _g=give;give=function(k){_g(k);if(!AC)return;
  if(VOX_BEER.test(k)){const praise=vox('beer_nice',{cd:'beer',cdT:300});vox('opening_beer_can',{delay:praise?voxLen('beer_nice')+0.1:0,over:praise})}
  else if(VOX_POUR.test(k))vox('pouring_drink');else if(k==='cig')vox('smoking_lighting_cigarette')}}
// every sip, bite and drag gets its sound; cigarettes sometimes end in a cough, food sometimes in a fart
{const _u=updateConsume;updateConsume=function(dt){const k=HELD.kind,l0=HELD.left;_u(dt);if(!k||HELD.kind!==k||!(HELD.left<l0))return;const I=ITEMS[k];
  if(I.drink){const k2=VOX_BEER.test(k)||Math.random()<0.5?'drink_taking_a_sip_02':'drink_taking_a_sip_01';if(vox(k2,{delay:0.45})&&k2==='drink_taking_a_sip_01'){const h=Math.max(0,0.45+voxLen(k2)-0.85);HELD.hold=h;HELD.act+=h}}
  else if(I.eat){vox(VOX_BIG.test(k)?'eating_01_large_portion':'eating_02_small_portion',{delay:0.35});if(HELD.left<=0&&Math.random()<0.5)VOX.fartAt=CLOCK.t+25+Math.random()*50}
  else if(I.smoke){vox('smoking_taking_a_drag',{delay:0.15});if(Math.random()<0.3)VOX.coughAt=CLOCK.t+9+Math.random()*3}}}
{const _t=takeSnus;takeSnus=function(first){const n=S.snus;_t(first);if(S.snus<n)vox('opening_and_closing_snus_box',{over:true})}}
{const _c=catchFish;catchFish=function(){_c();const f=HELD.fish;vox(f&&f.w>2.5?'fishing_gets_a_large_fish':'fishing_gets_a_small_fish',{delay:0.5})}}
// a new song on the radio he can hear: now and then it is his favourite
{const _n=newSong;newSong=function(){_n();if(!song||!S.playing)return;const r=radioHere();if(r&&r.l>0.3&&Math.random()<0.15)setTimeout(()=>vox('this_my_favourite_song',{cd:'song',cdT:400}),2500)}}

// the neighbourhood cat: it turns up, comes over, sits and stares, and gets told what he thinks of it
const CAT={m:null,st:'',x:0,y:0,a:0,t:0,next:90,said:false};
function makeCatMesh(){const g=new THREE.Group();const cols=[0x2a2622,0x8a5a30,0x9a9890,0xc8823c];const fur=mat(cols[Math.floor(Math.random()*cols.length)],{roughness:0.95}),wht=mat(0xeeeae0,{roughness:0.95}),eye=mat(0xb8c030,{roughness:0.2,emissive:0x202400});
  const body=new THREE.Group();g.add(body);body.add(E2Mesh(0.19,0.085,0.075,fur,0,0.22,0));body.add(E2Mesh(0.1,0.06,0.05,wht,0.06,0.18,0));
  const hd=new THREE.Group();hd.position.set(0.2,0.31,0);body.add(hd);hd.add(E2Mesh(0.062,0.056,0.064,fur,0,0,0));hd.add(E2Mesh(0.03,0.022,0.03,wht,0.05,-0.018,0));
  for(const z of [-1,1]){const e=new THREE.Mesh(new THREE.ConeGeometry(0.022,0.05,4),fur);e.position.set(-0.005,0.06,z*0.032);e.rotation.x=z*0.25;hd.add(e);hd.add(E2Mesh(0.01,0.012,0.008,eye,0.052,0.012,z*0.025))}
  const legs=[];for(const [x,z] of [[0.13,-0.045],[0.13,0.045],[-0.13,-0.045],[-0.13,0.045]]){const p=new THREE.Group();p.position.set(x,0.2,z);const l=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.016,0.2,6),fur);l.position.y=-0.1;p.add(l);body.add(p);legs.push(p)}
  const tail=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-0.17,0.24,0),new THREE.Vector3(-0.3,0.3,0),new THREE.Vector3(-0.34,0.45,0.03),new THREE.Vector3(-0.3,0.52,0.06)]),12,0.017,6,false),fur);body.add(tail);
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});g.userData={body,legs,hd};return g}
function catGone(){if(CAT.m)scene.remove(CAT.m);CAT.m=null;CAT.st='';CAT.next=CLOCK.t+150+Math.random()*200}
function updateCat(dt){
  if(!CAT.m){if(P.mode!=='foot'||S.ride||menuOpen||CLOCK.t<CAT.next)return;CAT.next=CLOCK.t+40;if(Math.random()>0.5)return;
    // only where people live: a house within 35 m
    let near=false;for(let k=0;k<12&&!near;k++){const a=k/12*TAU;for(const r of [10,20,30])if(buildingAt(P.x+Math.cos(a)*r,P.y+Math.sin(a)*r,1)){near=true;break}}if(!near)return;
    for(let k=0;k<16;k++){const a=Math.random()*TAU,x=P.x+Math.cos(a)*14,y=P.y+Math.sin(a)*14;if(groundAt(x,y)>0.3&&!buildingAt(x,y,0.6)){CAT.m=makeCatMesh();scene.add(CAT.m);CAT.x=x;CAT.y=y;CAT.a=a+Math.PI;CAT.st='come';CAT.t=0;CAT.said=false;break}}return}
  CAT.t+=dt;const dx=P.x-CAT.x,dy=P.y-CAT.y,d=Math.hypot(dx,dy);let sp=0;const U=CAT.m.userData;
  if(CAT.st==='come'){CAT.a+=angDiff(CAT.a,Math.atan2(dy,dx))*Math.min(1,dt*4);sp=d>1.8?1.4:0;if(d<=1.8){CAT.st='sit';CAT.t=0}if(CAT.t>25)CAT.st='run'}
  else if(CAT.st==='sit'){CAT.a+=angDiff(CAT.a,Math.atan2(dy,dx))*Math.min(1,dt*4);if(d>4){CAT.st='come';CAT.t=0}
    if(!CAT.said&&CAT.t>1.2&&vox('go_to_hell_you_cat_bastard')){CAT.said=true;CAT.t=1.2;toast(tr('Katten','The cat'),tr('"Dra åt helvete, din jävla katt!"','"Go to hell you cat bastard!"'))}
    if(CAT.said&&CAT.t>4.2||CAT.t>9){CAT.st='run';CAT.t=0}}
  else if(CAT.st==='run'){CAT.a+=angDiff(CAT.a,Math.atan2(-dy,-dx))*Math.min(1,dt*6);sp=6;if(d>30||CAT.t>10){catGone();return}}
  if(d>60){catGone();return}
  const nx=CAT.x+Math.cos(CAT.a)*sp*dt,ny=CAT.y+Math.sin(CAT.a)*sp*dt;if(!buildingAt(nx,ny,0.3)&&groundAt(nx,ny)>0.2){CAT.x=nx;CAT.y=ny}else CAT.a+=dt*3;
  const h=surfAt(CAT.x,CAT.y,P.h+2);CAT.m.position.set(CAT.x,h,CAT.y);CAT.m.rotation.y=-CAT.a;
  const ph=CLOCK.t*sp*3.2;U.legs.forEach((l,i)=>{l.rotation.z=sp>0?Math.sin(ph+(i%2?Math.PI:0)+(i>1?Math.PI/2:0))*0.6:0});
  const sit=CAT.st==='sit'?1:0;U.body.rotation.z+=((sit?0.45:0)-U.body.rotation.z)*Math.min(1,dt*5);U.body.position.y+=((sit?-0.05:0)-U.body.position.y)*Math.min(1,dt*5);U.legs[2].rotation.z=U.legs[3].rotation.z=sit?-1.1:U.legs[2].rotation.z}

// moods that come by themselves: drunk mumbling, speeding, standing about too long, the after-effects of food and smoke
{const _u=update;update=function(dt){_u(dt);if(!S.playing||S.paused||!AC)return;const t=CLOCK.t;
  if(S.drunkT>0){if(!VOX.drunkNext)VOX.drunkNext=t+6;if(t>VOX.drunkNext){vox(['drunk_mumbling_01','drunk_mumbling_02','drunk_mumbling_03','drunk_mumbling_04','drunk_mumbling_05','drunk_mumbling_06']);VOX.drunkNext=t+(14+Math.random()*24)/Math.max(1,(S.drunkLv||1)*0.7)}}else VOX.drunkNext=0;
  const fast=(P.mode==='car'||P.mode==='mc'||P.mode==='boat')&&!S.ride&&Math.abs(P.spd)>24;VOX.fastT=fast?VOX.fastT+dt:0;if(VOX.fastT>1.5)vox('driving_fast_commenting_01',{cd:'fast',cdT:150});
  const still=P.mode==='foot'&&!S.ride&&Math.abs(P.spd)<0.1&&!menuOpen&&!(HELD.act>0)&&!(typeof FISH!=='undefined'&&FISH.on);VOX.idle=still?VOX.idle+dt:0;if(!still)VOX.weird=false;
  if(VOX.idle>45&&!VOX.weird){VOX.weird=true;if(Math.random()<0.6)vox('being_weird')}
  if(VOX.idle>20&&Math.random()<dt/240)vox(['fart_01','fart_02_short'],{cd:'fart',cdT:180});
  if(VOX.fartAt&&t>VOX.fartAt){if(vox(['fart_01','fart_02_short'],{cd:'fart',cdT:120})||t>VOX.fartAt+20)VOX.fartAt=0}
  if(VOX.coughAt&&t>VOX.coughAt){if(vox(Math.random()<0.3?'coughing_01_long':'coughing_02_short',{cd:'cough',cdT:40})||t>VOX.coughAt+15)VOX.coughAt=0}
  updateCat(dt)}}
