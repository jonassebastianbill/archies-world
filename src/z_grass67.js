
// ================= v67 (Jonas): completely new grass, realistic up close, no slower =================
// The old grass was 4-16 thousand crossed picture cards. Large see-through cards cost a lot of pixels and looked like paper cut-outs.
// Now every blade is a small bent, folded strip of its own, and there are no see-through pixels at all in the grass:
//  - a 96 x 96 m window of two small textures round the camera (MASK67) says for every square metre how high the ground is, how long,
//    dense and dry the grass is, how many flowers there are and what colour the ground has; it is filled in a little per frame;
//  - patches of 2 x 2 m with ready-made blades are drawn only where the camera looks (instancing). Five levels of detail share the same
//    blades (a far patch is the first few blades of the near one, drawn wider), so nothing pops when you walk;
//  - all light (sun, sky, shadow, lamps, headlights, light shining through the blade) is worked out per corner in the vertex shader,
//    which leaves almost nothing to do per pixel;
//  - the kinds: mown lawn, park grass, meadow, field, forest tufts, marsh. Flowers and seed heads stand on stems (ox-eye daisy, buttercup,
//    wood cranesbill, clover, cow parsley, timothy, harebell; daisies and dandelions in lawns).
// It is not drawn in the water mirror, and the ground under it gets a new close-up texture and shade between the blades.
const G67={N:96,R:44,cell:2,on:true,grp:null,uni:null,lod:[],fl:null,q:1,t:0,
  LV:[{d:0,n:1800,s:3},{d:5,n:740,s:2},{d:9,n:256,s:2},{d:16,n:92,s:1},{d:26,n:40,s:1}],F0:3,FE:1.8};
const MASK67=(()=>{const N=G67.N;const a=new Uint8Array(N*N*4),b=new Uint16Array(N*N*4);
  const mk=(d,ty)=>{const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat,ty);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;t.colorSpace=THREE.NoColorSpace;t.needsUpdate=true;return t};
  return {a,b,ta:mk(a,THREE.UnsignedByteType),tb:mk(b,THREE.HalfFloatType),X:new Int32Array(N*N).fill(1<<30),Y:new Int32Array(N*N).fill(1<<30),len:new Float32Array(N*N),fl:new Float32Array(N*N),h:new Float32Array(N*N),q:[],qi:0,cx:1e9,cy:1e9}})();

// ---- what grows on one square metre: O = {d density 0..1, l blade length in m, dry 0..1, f flowers 0..1} ----
const _s67={d:0,l:0.1,dry:0,f:0};
// slabs, decks and steps standing on the ground: a ray down on the real meshes (not the terrain or the long road strips), only where one covers the spot
function slab67(x,y,g){const L=SOLID38.grid.get(Math.floor(x/40)*100003+Math.floor(y/40));if(!L)return false;
  for(const e of L){if(x<e.x0-0.4||x>e.x1+0.4||y<e.z0-0.4||y>e.z1+0.4||e.y0>g+0.5||e.y1<g+0.02||e.x1-e.x0>45||e.z1-e.z0>45||!e.o.parent||!e.o.visible)continue;
    SOLID38.rc.set(SOLID38.o.set(x,g+1.2,y),SOLID38.d);SOLID38.rc.far=1.19;if(SOLID38.rc.intersectObject(e.o,false).length)return true}return false}
function plot67(x,y,g){const O=_s67;O.d=0;O.l=0.1;O.dry=0;O.f=0;
  const jx=x+(nt(x*0.33,y*0.33)-0.5)*7,jy=y+(nt(x*0.33+50,y*0.33+50)-0.5)*7;const c=covAt(jx,jy);
  const hx=groundAt(x+1.5,y)-groundAt(x-1.5,y),hy=groundAt(x,y+1.5)-groundAt(x,y-1.5);const col=groundColor(x,y,c,g,Math.hypot(hx,hy)/3);O.c=col;const rock=GCR;
  if(g<0.45||c===C_WATER||c===C_PAVED||c===C_SAND)return O;
  const n1=nt(x*0.11+3,y*0.11+8),n2=nt(x*0.35+60,y*0.35+21),n3=nt(x*0.04+90,y*0.04+44);
  switch(c){
    case C_RES:O.d=1;O.l=0.085+0.02*n2;O.dry=0.1+0.3*sstep(0.6,0.9,n2);O.f=0.18*sstep(0.45,0.7,n1);break;
    case C_GRASS:{/* lawn in the parks and round the houses, meadow only further out */const k=buildingAt(x,y,22)?0:sstep(0.5,0.66,n3);O.d=1;O.l=lerp(0.09+0.025*n2,0.26+0.22*n1,k);O.dry=0.12+0.3*n2;O.f=lerp(0.18,0.7,k)*sstep(0.3,0.6,n1);break}
    case C_NAT:O.d=0.95;O.l=0.3+0.3*n1+0.12*n2;O.dry=0.2+0.5*sstep(0.35,0.75,n2);O.f=0.35+0.65*sstep(0.35,0.7,n1);break;
    case C_FARM:O.d=1;O.l=0.42+0.14*n1;O.dry=0.62+0.25*n2;O.f=0.45;break;
    case C_WET:O.d=0.95;O.l=0.45+0.3*n1;O.dry=0.3*n2;O.f=0.25;break;
    case C_SCRUB:O.d=0.75*sstep(0.25,0.55,n2)+0.2;O.l=0.22+0.25*n1;O.dry=0.25+0.4*n2;O.f=0.4;break;
    case C_FOREST:O.d=0.8*sstep(0.42,0.68,n1*0.55+n2*0.45);O.l=0.14+0.24*n2;O.dry=0.1+0.3*n1;O.f=0.22;break;
    case C_ROCK:O.d=0.55*sstep(0.55,0.75,n2);O.l=0.1+0.16*n1;O.dry=0.5;O.f=0.2;break}
  O.d*=clamp(1-rock*1.35,0,1);if(O.d<=0.01)return O;
  // looked-after ground is mown short
  if(inCem(x,y)||inGarden(x,y)){O.l=0.075+0.02*n2;O.dry*=0.5;O.f*=0.25;if(typeof A49!=='undefined'&&A49.pads&&A49.pads.some(q=>Math.hypot(q.x-x,q.y-y)<6)){O.d=0;return O}}
  if(inField(x,y)||onPier(x,y)||bmaskAt(x,y)&&(buildingAt(x,y,O.l>0.15?1.1:0.7)||typeof inMoat63==='function'&&Math.hypot(x-896,y+365)<140)){O.d=0;return O}
  // roads and paths: bare edge, then short trampled grass, then the full length
  {const nr=nearRoad(x,y,3.2,null);if(nr&&!(nr.rd.bridge||nr.rd.tunnel)){const e=nr.rd.drive?0.55:0.25;if(nr.d<e+0.35){O.d=0;return O}const k=sstep(e+0.3,e+2.4,nr.d);O.l=Math.min(O.l,lerp(0.075,O.l,k));O.d*=lerp(0.6,1,k)}}
  if(DITCH41.runs.length&&ditchDepth41(x,y,false)<-0.02){O.d=0;return O}
  // the raised side of a floor or deck (surfAt), or any slab lying on the ground
  if(surfAt(x,y,g+0.6)>g+0.03||slab67(x,y,g)){O.d=0;return O}
  // freshly mown churchyard
  if(MOW66.ch&&MOW66.cut.size&&((A49.job&&A49.job.k==='mow')||MOW66.day===(S.day|0))&&MOW66.cut.has(mowKey66(x,y))){O.l=0.05;O.f=0}
  return O}
function fill67(i){const M=MASK67,x=M.X[i]+0.5,y=M.Y[i]+0.5,g=groundAt(x,y),O=plot67(x,y,g),H=THREE.DataUtils.toHalfFloat,c=O.c;
  M.a[4*i]=c[0];M.a[4*i+1]=c[1];M.a[4*i+2]=c[2];M.a[4*i+3]=O.d*255;M.b[4*i]=H(g);M.b[4*i+1]=H(O.l);M.b[4*i+2]=H(O.dry);M.b[4*i+3]=H(O.d>0.05?O.f:0);
  M.len[i]=O.d>0.02?O.l:0;M.fl[i]=O.d>0.05?O.f:0;M.h[i]=g}
// queue the square metres that came into the window, nearest first, and fill in as many as the time allows
function mask67(cx,cy,ms){const M=MASK67,N=G67.N,ix=Math.round(cx),iy=Math.round(cy);
  if(MOW66.dirty){MOW66.dirty=0;const px=Math.floor(P.x),py=Math.floor(P.y);for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const k=((py+j)%N+N)%N*N+((px+i)%N+N)%N;if(M.X[k]===px+i&&M.Y[k]===py+j)fill67(k)}M.ta.needsUpdate=M.tb.needsUpdate=true}
  if(Math.abs(ix-M.cx)>=2||Math.abs(iy-M.cy)>=2){M.cx=ix;M.cy=iy;const h=N/2-1,L=[];const far=M.far=M.far||new Uint8Array(N*N);
    for(let j=-h;j<h;j++){const y=iy+j,r=(y%N+N)%N*N;for(let i=-h;i<h;i++){const x=ix+i,k=r+(x%N+N)%N;if(M.X[k]!==x||M.Y[k]!==y||far[k]){if(M.X[k]!==x||M.Y[k]!==y){M.X[k]=x;M.Y[k]=y;M.a[4*k+3]=0;M.len[k]=0;M.fl[k]=0;far[k]=1}L.push([i*i+j*j,k])}}}
    L.sort((a,b)=>a[0]-b[0]);M.q=L;M.qi=0;if(L.length)M.ta.needsUpdate=true}
  if(M.qi<M.q.length){solidIndex();const t0=performance.now();let n=0;while(M.qi<M.q.length&&((n&15)||performance.now()-t0<ms)){const k=M.q[M.qi++][1];fill67(k);M.far[k]=0;n++}M.ta.needsUpdate=M.tb.needsUpdate=true}}
// forget everything (a house, a pad or the season changed): refill from the middle, old grass stays until its square is redone
function reset67(){const M=MASK67;if(M.far)M.far.fill(1);M.cx=1e9}

// ---- shader parts shared by blades and flowers ----
const HEAD67=`
precision highp float;precision highp int;
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <fog_pars_vertex>
uniform sampler2D tA67,tB67;uniform float uQ67,uT67,uWind67,uAut67,uWet67,uEnv67;uniform vec3 uSky67,uGnd67,uPl67;uniform int uNC67;uniform vec4 uC67[6],uH67[6];
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0 && !defined(PLAIN67)
uniform sampler2D directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];uniform mat4 directionalShadowMatrix[NUM_DIR_LIGHT_SHADOWS];
#endif
float h67(vec2 p){p=fract(p*vec2(0.1031,0.11369));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);}
float shade67(vec3 w){
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0 && !defined(PLAIN67)
  if(!receiveShadow)return 1.;vec4 s=directionalShadowMatrix[0]*vec4(w,1.);vec3 q=s.xyz/s.w;if(q.x<=0.||q.x>=1.||q.y<=0.||q.y>=1.||q.z>=1.)return 1.;
  float r=0.;vec2 o=vec2(0.0007,0.);r+=step(q.z-0.0006,unpackRGBAToDepth(textureLod(directionalShadowMap[0],q.xy+o.xy,0.)));r+=step(q.z-0.0006,unpackRGBAToDepth(textureLod(directionalShadowMap[0],q.xy-o.yx,0.)));return r*0.5;
#else
  return 1.;
#endif
}
// wind: slow gusts rolling over the field, a quick shiver per plant
vec2 wind67(vec2 w,float r){float g=sin(dot(w,vec2(0.21,0.13))-uT67*1.15)*0.5+0.5;g*=0.55+0.45*sin(dot(w,vec2(-0.07,0.17))+uT67*0.43);
  return vec2(0.86,0.5)*(0.035+g*(0.13+0.5*uWind67))+vec2(sin(uT67*3.3+r*40.),cos(uT67*2.7+r*57.))*(0.018+0.05*uWind67);}
bool car67(vec2 w){for(int i=0;i<uNC67;i++){vec2 d=w-uC67[i].xy;vec2 l=vec2(d.x*uC67[i].z+d.y*uC67[i].w,-d.x*uC67[i].w+d.y*uC67[i].z)-uH67[i].zw;if(abs(l.x)<uH67[i].x&&abs(l.y)<uH67[i].y)return true;}return false;}
// lamps, torches and headlights; skipped while they are off
vec3 lamps67(vec3 mv,vec3 n){vec3 o=vec3(0.);IncidentLight L;
#if NUM_POINT_LIGHTS > 0 && !defined(PLAIN67)
  for(int i=0;i<NUM_POINT_LIGHTS;i++){if(pointLights[i].color.r+pointLights[i].color.g>0.001&&distance(pointLights[i].position,mv)<pointLights[i].distance){getPointLightInfo(pointLights[i],mv,L);o+=L.color*(0.35+0.65*abs(dot(n,L.direction)));}}
#endif
#if NUM_SPOT_LIGHTS > 0 && !defined(PLAIN67)
  for(int i=0;i<NUM_SPOT_LIGHTS;i++){if(spotLights[i].color.r>0.001){getSpotLightInfo(spotLights[i],mv,L);o+=L.color*(0.35+0.65*abs(dot(n,L.direction)));}}
#endif
  return o;}
`;
const VS67=HEAD67+`
attribute vec4 aB,aC;attribute vec3 aI;varying vec3 vC67,vD67;varying float vU67;
void kill(){gl_Position=vec4(0.,0.,-2.,1.);vC67=vD67=vec3(0.);vU67=0.;
#ifdef USE_FOG
vFogDepth=0.;
#endif
}
void main(){
  vec2 p=aB.xy;float k=aI.z;if(k>3.5){p.x=1.-p.x;k-=4.;}if(k>1.5){p=vec2(1.-p.y,p.x);k-=2.;}if(k>0.5)p=1.-p;
  vec2 w=aI.xy+p*2.;vec4 A=textureLod(tA67,w/96.,0.);vec4 B=textureLod(tB67,w/96.,0.);
  vec3 cr=vec3(w.x,B.x,w.y)-cameraPosition;float d=length(cr);
  // how many of the patch's blades are left at this distance; the last ones to go shrink away
  float tall=smoothstep(0.16,0.36,B.y);float f=min(1.,uQ67*pow(${G67.F0.toFixed(1)}/max(d,0.01),${G67.FE.toFixed(2)}));
  float keep=f*mix(1.,0.85,tall)*min(1.,A.a*1.25);float s=clamp((keep-aB.z)/(keep*0.22+1e-5),0.,1.);
  s*=1.-smoothstep(${(G67.R-14).toFixed(1)},${(G67.R-1).toFixed(1)},d);
  if(s<=0.01||A.a<0.03||uNC67>0&&car67(w)){kill();return;}
  float t=position.y,h2=h67(w*7.3);
  // clumps lean and grow together
  vec2 cl=floor(w*mix(5.,2.6,tall));float hc=h67(cl);float L=B.y*(0.5+0.62*aC.z)*mix(0.8,1.22,hc)*s;
  float fa=mix(aC.x,hc*6.2832,0.35);vec2 dr=vec2(cos(fa),sin(fa));
  float lean=mix(0.25+0.75*aC.y,0.12+0.62*aC.y*aC.y+0.1*hc,tall);
  vec2 b=dr*lean*L+wind67(w,aB.w)*L*mix(0.35,1.,tall);
  // blades step aside for LazyBoy's legs
  {vec2 e=w-uPl67.xz;float q=length(e);float pu=(1.-smoothstep(0.12,0.55,q))*step(abs(B.x-uPl67.y),0.7);b+=e/max(q,0.02)*pu*L*0.9;L*=1.-0.45*pu;}
  float bl=min(length(b),L*0.94);b=normalize(b+1e-5)*bl;float up=sqrt(max(L*L-bl*bl,0.));
  vec3 P2=vec3(b.x,up*mix(1.,0.86,tall*aC.y),b.y),P1=vec3(b.x*0.18,up*0.72,b.y*0.18);
  vec3 q=2.*(1.-t)*t*P1+t*t*P2,tn=normalize(2.*(1.-t)*P1+2.*t*(P2-P1)+vec3(0.,1e-4,0.));
  vec2 vd=normalize(cr.xz+1e-5);vec2 sd=vec2(-dr.y,dr.x),pv=vec2(-vd.y,vd.x);pv*=dot(sd,pv)<0.?-1.:1.;sd=normalize(mix(sd,pv,0.35+0.35*smoothstep(6.,20.,d)));
  float wd=mix(0.0032,0.0036,tall)*(0.65+0.8*h2)/pow(f,mix(0.78,0.66,tall));wd=min(wd,L*0.5)*(0.35+0.65*s);
  q.xz+=sd*position.x*wd*mix(0.72,1.,smoothstep(0.,0.35,t))*(1.-t*t*0.72);
  vec3 wp=vec3(w.x,B.x-0.012,w.y)+q;vec3 V=normalize(cameraPosition-wp);vec3 S3=vec3(sd.x,0.,sd.y);
  vec3 N=normalize(cross(S3,tn));if(dot(N,V)<0.)N=-N;
  // colour: own green for every blade, drawn towards the painted ground, straw for the dry ones and the tips
  vec3 gnd=pow(A.rgb,vec3(2.2));float r=aC.w;
  vec3 col=mix(vec3(0.085,0.165,0.022),vec3(0.19,0.265,0.05),r);col=mix(col,vec3(0.05,0.125,0.035),step(0.72,h2)*0.75);col*=mix(0.8,1.2,hc);
  col=mix(col,gnd*1.15,0.38);float dry=clamp(B.z+uAut67*0.45,0.,1.);
  float st=smoothstep(1.02-dry*0.55,1.06-dry*0.55,fract(r*7.31+h2));col=mix(col,vec3(0.36,0.28,0.12),st*0.8);
  col=mix(col,vec3(0.30,0.25,0.10),smoothstep(0.55,1.,t)*dry*0.55);col*=mix(vec3(1.),vec3(1.1,1.04,0.8),smoothstep(0.35,0.,t)*0.6);
  col=mix(col,gnd,smoothstep(10.,40.,d)*0.6);col*=1.-0.25*uWet67;
  float ao=mix(mix(0.38,0.26,tall),1.,smoothstep(0.,mix(0.7,0.85,tall),t));ao=mix(ao,0.86,smoothstep(8.,30.,d)*0.7);
  float sh=shade67(wp+vec3(0.,0.05,0.));vec4 mvPosition=viewMatrix*vec4(wp,1.);
  // both halves of the folded blade
  vec3 Na=normalize(N+S3*0.6),Nb=normalize(N-S3*0.6);vec3 ca=vec3(0.),cb=vec3(0.);
  #if NUM_DIR_LIGHTS > 0
  {vec3 sl=directionalLights[0].color*sh*mix(ao,1.,0.35);vec3 Ld=normalize((vec4(directionalLights[0].direction,0.)*viewMatrix).xyz);
    float na=dot(Na,Ld),nb=dot(Nb,Ld);vec3 tr=col*vec3(1.25,1.3,0.45);float bk=pow(max(dot(-V,Ld),0.),3.);
    ca+=sl*(col*max(na,0.)+tr*max(-na,0.)*(0.5+0.9*bk));cb+=sl*(col*max(nb,0.)+tr*max(-nb,0.)*(0.5+0.9*bk));
    // part of the light is that of the whole sward, as if it were a flat field; keeps far grass and ground the same
    vec3 fl=sl*col*max(Ld.y,0.)*1.0;ca=mix(ca,fl,0.35+0.35*smoothstep(6.,30.,d));cb=mix(cb,fl,0.35+0.35*smoothstep(6.,30.,d));
    vec3 H=normalize(Ld+V);float gl=(0.10+0.35*uWet67)*(1.-smoothstep(10.,30.,d));ca+=sl*gl*pow(max(dot(Na,H),0.),22.);cb+=sl*gl*pow(max(dot(Nb,H),0.),22.);}
  #endif
  vec3 sky=mix(uGnd67,uSky67,0.5+0.5*mix(N.y,1.,0.6))*ao;vec3 am=col*(sky*1.8+lamps67(mvPosition.xyz,normalize(mat3(viewMatrix)*N)));
  am+=uSky67*0.05*pow(1.-max(dot(N,V),0.),3.)*ao;
  ca=(ca+am)*RECIPROCAL_PI;cb=(cb+am)*RECIPROCAL_PI;vC67=(ca+cb)*0.5;vD67=(ca-cb)*0.5;vU67=position.x;
  gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}`;
const FS67=`
#include <common>
#include <fog_pars_fragment>
varying vec3 vC67,vD67;varying float vU67;
void main(){float u=vU67;vec3 c=vC67+vD67*clamp(u*4.,-1.,1.);c*=1.+0.16*(1.-smoothstep(0.05,0.2,abs(u)))-0.07*step(0.72,abs(u));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;
// one patch: n blades spread evenly (every shorter list is spread evenly too), s strips per blade
function patch67(n,s){const N0=G67.LV[0].n,V=s*2+1,pos=new Float32Array(n*V*3),B=new Float32Array(n*V*4),C=new Float32Array(n*V*4),ix=new (n*V>65535?Uint32Array:Uint16Array)(n*(s*2-1)*3);const r=mulberry32(6701);let o=0;
  for(let i=0;i<n;i++){const b=[(0.5+i*0.7548776662+(r()-0.5)*0.03+1)%1,(0.5+i*0.5698402910+(r()-0.5)*0.03+1)%1,(i+0.5)/N0,r()],c=[r()*TAU,r(),r(),r()],v0=i*V;
    for(let k=0;k<V;k++){const v=v0+k,tip=k===V-1;pos[3*v]=tip?0:(k&1?1:-1);pos[3*v+1]=tip?1:(k>>1)/s*(s===1?1:0.96);B.set(b,4*v);C.set(c,4*v)}
    for(let k=0;k<s-1;k++){const a=v0+k*2;ix[o++]=a;ix[o++]=a+1;ix[o++]=a+2;ix[o++]=a+1;ix[o++]=a+3;ix[o++]=a+2}const a=v0+(s-1)*2;ix[o++]=a;ix[o++]=a+1;ix[o++]=a+2}
  const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('aB',new THREE.BufferAttribute(B,4));g.setAttribute('aC',new THREE.BufferAttribute(C,4));g.setIndex(new THREE.BufferAttribute(ix,1));return g}
function inst67(g,mat,max,order){const I=new THREE.InstancedBufferAttribute(new Float32Array(max*3),3);I.setUsage(THREE.DynamicDrawUsage);g.setAttribute('aI',I);g.instanceCount=0;const m=new THREE.Mesh(g,mat);
  m.frustumCulled=false;m.receiveShadow=true;m.castShadow=false;m.matrixAutoUpdate=false;m.renderOrder=order;m.raycast=()=>{};m.userData.noMerge=true;return {m,g,I,max,n:0}}

// ---- flowers and seed heads ----
// species: size of the head, height range, x3 = across the stem (a disc) or 1 = standing (turned to the camera)
const FL67=[[0.046,0.36,0.55,0],[0.024,0.38,0.62,0],[0.033,0.34,0.55,0],[0.026,0.16,0.32,1],[0.085,0.62,0.98,0],[0.085,0.5,0.85,1],[0.028,0.22,0.42,1],[0.078,0.5,0.85,1],[0.021,0.05,0.09,0],[0.04,0.06,0.14,0]];
function flTex67(){const S=128,c=document.createElement('canvas');c.width=S*5;c.height=S*2;const g=c.getContext('2d'),r=mulberry32(6702);
  const at=(i,f)=>{g.save();g.beginPath();g.rect((i%5)*S,Math.floor(i/5)*S,S,S);g.clip();g.translate((i%5)*S+S/2,Math.floor(i/5)*S+S/2);f();g.restore()};
  const petals=(n,R,w,r0,col,tip,notch)=>{for(let k=0;k<n;k++){g.save();g.rotate(k/n*TAU+(r()-0.5)*0.12);const L=R*(0.92+r()*0.1),q=g.createLinearGradient(r0,0,L,0);q.addColorStop(0,col[0]);q.addColorStop(0.35,col[1]);q.addColorStop(1,tip||col[1]);g.fillStyle=q;g.beginPath();g.moveTo(r0*0.6,0);
      g.bezierCurveTo(L*0.45,-w,L*0.92,-w*0.95,L,notch?-w*0.35:-w*0.15);if(notch)g.lineTo(L*0.92,0);g.lineTo(L,notch?w*0.35:w*0.15);g.bezierCurveTo(L*0.92,w*0.95,L*0.45,w,r0*0.6,0);g.fill();g.strokeStyle=col[2];g.lineWidth=1;g.stroke();
      if(col[3]){g.strokeStyle=col[3];g.lineWidth=0.9;for(const a of [-0.4,0,0.4]){g.beginPath();g.moveTo(r0,a*w*0.3);g.quadraticCurveTo(L*0.5,a*w*1.1,L*0.88,a*w);g.stroke()}}g.restore()}};
  const dots=(n,R,cols,s)=>{for(let i=0;i<n;i++){const a=i*2.39996,d=Math.sqrt(i/n)*R;g.fillStyle=cols[(r()*cols.length)|0];g.beginPath();g.arc(Math.cos(a)*d,Math.sin(a)*d,s,0,TAU);g.fill()}};
  at(0,()=>{petals(21,61,7.5,14,['#d9d8c8','#f6f5ee','rgba(150,150,140,0.45)','rgba(170,172,165,0.35)']);dots(150,17,['#e8b418','#d29a10','#f4cc3a','#b8800c'],1.7)});
  at(1,()=>{petals(5,60,33,6,['#b89a08','#f2cc12','rgba(140,110,0,0.5)','rgba(190,150,0,0.35)'],'#f8da30');dots(60,17,['#e0c020','#b8c030','#f4e060'],2)});
  at(2,()=>{petals(5,60,31,6,['#e6dcf0','#9a78c4','rgba(80,50,120,0.5)','rgba(92,58,140,0.55)'],'#8a62ba',true);dots(12,10,['#e8e0c8','#6a4a90'],2.4)});
  at(3,()=>{for(let i=0;i<150;i++){const a=r()*TAU,d=Math.sqrt(r())*50,x=Math.cos(a)*d,y=Math.sin(a)*d*0.92-4;const l=60+(-y/50)*14+r()*12;g.save();g.translate(x,y);g.rotate(Math.atan2(y-40,x)+(r()-0.5)*0.3);g.fillStyle=`hsl(${322+r()*14},${28+r()*12}%,${l*0.85}%)`;g.beginPath();g.ellipse(4,0,11,3.1,0,0,TAU);g.fill();g.restore()}
    g.fillStyle='#4a6a2a';g.beginPath();g.ellipse(0,46,16,8,0,0,TAU);g.fill()});
  at(4,()=>{for(let k=0;k<13;k++){const a=k*2.4,d=k?18+Math.sqrt(k/12)*28:0,x=Math.cos(a)*d,y=Math.sin(a)*d;g.strokeStyle='#7c9450';g.lineWidth=1.6;g.beginPath();g.moveTo(0,0);g.lineTo(x,y);g.stroke();for(let i=0;i<20;i++){const b=r()*TAU,q=Math.sqrt(r())*13,v=226+r()*28|0;g.fillStyle=`rgb(${v},${v},${v-14})`;for(let m=0;m<4;m++){g.beginPath();g.arc(x+Math.cos(b)*q+Math.cos(m*1.57)*1.7,y+Math.sin(b)*q+Math.sin(m*1.57)*1.7,1.5,0,TAU);g.fill()}g.fillStyle='#b8c080';g.fillRect(x+Math.cos(b)*q-0.6,y+Math.sin(b)*q-0.6,1.2,1.2)}}});
  // timothy: a dense narrow spike with fine bristles
  at(5,()=>{for(let i=0;i<620;i++){const v=r(),y=60-v*118,wd=7*Math.pow(Math.sin(Math.PI*Math.min(1,0.08+v*0.9)),0.35),x=(r()*2-1)*wd;const l=(34+r()*24)*(1-0.25*Math.abs(x)/wd);g.strokeStyle=`hsl(${68+r()*24},${26+r()*16}%,${l}%)`;g.lineWidth=1.3;g.beginPath();g.moveTo(x,y);g.lineTo(x*1.45,y-4.5);g.stroke()}});
  at(6,()=>{const q=g.createLinearGradient(0,-40,0,44);q.addColorStop(0,'#5a62b8');q.addColorStop(1,'#8f98e2');g.fillStyle=q;g.beginPath();g.moveTo(-10,-44);g.bezierCurveTo(-40,-34,-34,14,-50,44);g.lineTo(-25,30);g.lineTo(-14,50);g.lineTo(0,32);g.lineTo(14,50);g.lineTo(25,30);g.lineTo(50,44);g.bezierCurveTo(34,14,40,-34,10,-44);g.fill();g.strokeStyle='rgba(50,56,130,0.5)';g.lineWidth=1.4;for(const x of [-14,0,14]){g.beginPath();g.moveTo(x*0.4,-42);g.quadraticCurveTo(x,0,x,46);g.stroke()}g.fillStyle='#5a7a38';g.fillRect(-9,-52,18,10)});
  // meadow grass panicle: thin side branches with small spikelets
  at(7,()=>{g.strokeStyle='#77744a';g.lineWidth=2;g.beginPath();g.moveTo(0,64);g.lineTo(0,-60);g.stroke();for(let k=0;k<30;k++){const v=k/30,y=58-v*114,sd=k&1?1:-1,l=(1-v)*24+5,ex=sd*l*(0.6+r()*0.5),ey=y-l*(0.7+r()*0.7);g.strokeStyle='#807a50';g.lineWidth=1.1;g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(ex*0.4,y-6,ex,ey);g.stroke();
      for(let i=0;i<5;i++){const t=0.4+i/7,x=ex*t,yy=y+(ey-y)*t;g.save();g.translate(x+(r()-0.5)*3,yy);g.rotate(sd*0.35+(r()-0.5)*0.6);g.fillStyle=r()<0.45?`hsl(${345+r()*15},${12+r()*10}%,${36+r()*14}%)`:`hsl(${54+r()*20},${20+r()*12}%,${42+r()*14}%)`;g.beginPath();g.ellipse(0,0,1.5,5,0,0,TAU);g.fill();g.restore()}}});
  at(8,()=>{petals(34,60,4.6,14,['#e8e4e0','#f8f6f4','rgba(170,150,160,0.5)'],'#f4dfe6');dots(90,19,['#f0c020','#e0a810'],2.2)});
  at(9,()=>{for(let l=0;l<4;l++){const R=62-l*13;for(let k=0;k<34-l*5;k++){g.save();g.rotate(k/(34-l*5)*TAU+l*0.2+(r()-0.5)*0.1);g.fillStyle=`hsl(${46+l*-2+r()*4},95%,${54-l*3+r()*6}%)`;g.beginPath();g.moveTo(4,-1.6);g.lineTo(R,-3);g.lineTo(R+1,3);g.lineTo(4,1.6);g.fill();g.strokeStyle='rgba(170,110,0,0.35)';g.lineWidth=0.7;g.stroke();g.restore()}}});
  // bleed the colours out under the see-through edge so far heads do not get a dark rim
  const im=g.getImageData(0,0,c.width,c.height),D=im.data,W=c.width,H=c.height;const D2=new Uint8Array(D.length);for(let cell=0;cell<10;cell++){let a=0,b=0,q=0,n=0;const X=(cell%5)*S,Y=Math.floor(cell/5)*S;
    for(let y=Y;y<Y+S;y++)for(let x=X;x<X+S;x++){const k=4*(y*W+x);if(D[k+3]>200){a+=D[k];b+=D[k+1];q+=D[k+2];n++}}n=n||1;for(let y=Y;y<Y+S;y++)for(let x=X;x<X+S;x++){const k=4*(y*W+x),o=D[k+3]/255;D2[k]=D[k]*o+a/n*(1-o);D2[k+1]=D[k+1]*o+b/n*(1-o);D2[k+2]=D[k+2]*o+q/n*(1-o);D2[k+3]=D[k+3]}}
  const t=new THREE.DataTexture(D2,W,H,THREE.RGBAFormat);t.colorSpace=THREE.SRGBColorSpace;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=ANISO;t.needsUpdate=true;return t}
const VSF67=HEAD67+`
attribute vec4 aB;attribute vec3 aI;varying vec3 vC67;varying vec3 vT67;uniform vec4 uSp67[10];
void main(){
  vec2 p=aB.xy;float k=aI.z;if(k>3.5){p.x=1.-p.x;k-=4.;}if(k>1.5){p=vec2(1.-p.y,p.x);k-=2.;}if(k>0.5)p=1.-p;
  vec2 w=aI.xy+p*2.;vec4 A=textureLod(tA67,w/96.,0.);vec4 B=textureLod(tB67,w/96.,0.);vec3 cr=vec3(w.x,B.x,w.y)-cameraPosition;float d=length(cr);
  float tall=step(0.25,B.y);float r=h67(w*3.1),r2=h67(w*5.7+3.);
  // drifts of the same flower: the kind follows a slow pattern in the world
  float z=h67(floor(w*0.22+r*0.55));int sp;
  if(tall<0.5)sp=z<0.55?8:9;else if(B.z>0.6&&B.y>0.4)sp=r<0.75?5:7;else if(r<0.3)sp=7;else if(r<0.4)sp=5;
  else sp=z<0.24?0:z<0.44?1:z<0.62?2:z<0.76?3:z<0.9?4:6;
  float want=B.w*(tall<0.5?0.4:1.)*(1.-uAut67)*(1.-smoothstep(14.,25.,d));float s=clamp((want-aB.z)*8.,0.,1.);
  if(s<=0.01||A.a<0.05||uNC67>0&&car67(w)){gl_Position=vec4(0.,0.,-2.,1.);vC67=vec3(0.);vT67=vec3(0.);
#ifdef USE_FOG
vFogDepth=0.;
#endif
    return;}
  vec4 Q=uSp67[sp];float H=mix(Q.y,Q.z,r2);if(tall>0.5)H=min(H,B.y*1.75)*mix(0.85,1.,s);else H=B.y*mix(0.95,1.3,r2);H*=s;
  float t=position.y,a=aB.w*6.2832;vec2 b=vec2(cos(a),sin(a))*H*0.16+wind67(w,aB.w)*H*0.75;
  {vec2 e=w-uPl67.xz;float q=length(e);float pu=(1.-smoothstep(0.12,0.55,q))*step(abs(B.x-uPl67.y),0.7);b+=e/max(q,0.02)*pu*H*0.7;H*=1.-0.35*pu;}
  vec3 st=vec3(b.x*t*t,H*t,b.y*t*t);vec3 ax=normalize(vec3(b.x*2.,H,b.y*2.));vec2 vd=normalize(cr.xz+1e-5);vec3 R=vec3(-vd.y,0.,vd.x);
  vec3 wp=vec3(w.x,B.x-0.01,w.y)+st,N;vec3 V=normalize(-cr);float grow=1.+d*0.035;
  if(position.z<0.5){wp+=R*position.x*(0.0011+0.0006*d*0.35);N=normalize(V*vec3(1.,0.,1.)+vec3(0.,0.4,0.));vC67=mix(vec3(0.075,0.12,0.03),vec3(0.2,0.18,0.07),sp==5||sp==7?0.8:0.)*mix(0.35,1.,t);vT67=vec3(0.,0.,0.);}
  else{float sz=Q.x*(0.8+0.45*r)*grow*s;vec2 c=vec2(position.x,normal.y);vec2 uv=c*0.5+0.5;
    if(Q.w>0.5){vec3 U=normalize(ax+vec3(0.,0.3,0.));if(sp==6)U=vec3(0.,1.,0.);wp+=(R*c.x+U*(c.y*(sp==6?1.:1.)+(sp==6?-0.6:0.85)))*sz*1.;N=normalize(V+vec3(0.,0.35,0.));if(sp!=6)uv.y=1.-uv.y;else uv.y=1.-uv.y;}
    else{vec3 U=normalize(ax+vec3(cos(a),0.,sin(a))*0.35+V*0.45);vec3 X=normalize(cross(U,vec3(sin(a),0.02,cos(a)))),Z=cross(U,X);float cup=(sp==4?-0.1:sp==0?-0.06:sp==9?-0.2:0.3);wp+=(X*c.x+Z*c.y+U*cup*dot(c,c)*0.5)*sz;N=U;if(dot(N,V)<0.)N=mix(N,V,0.5);}
    vC67=vec3(1.);vT67=vec3((uv+vec2(float(sp%5),float(sp/5)))*vec2(0.2,0.5),1.);}
  N=normalize(N);vec4 mvPosition=viewMatrix*vec4(wp,1.);vec3 li=mix(uGnd67,uSky67,0.5+0.5*N.y)+lamps67(mvPosition.xyz,normalize(mat3(viewMatrix)*N));
  #if NUM_DIR_LIGHTS > 0
  {vec3 Ld=normalize((vec4(directionalLights[0].direction,0.)*viewMatrix).xyz);float n=dot(N,Ld);li+=directionalLights[0].color*shade67(wp+vec3(0.,0.05,0.))*(max(n,0.)*0.8+0.2*max(Ld.y,0.)+max(-n,0.)*0.45);}
  #endif
  vC67*=li*RECIPROCAL_PI*(1.-0.2*uWet67);gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}`;
const FSF67=`
#include <common>
#include <fog_pars_fragment>
uniform sampler2D tF67;varying vec3 vC67;varying vec3 vT67;
void main(){vec3 c=vC67;if(vT67.z>0.5){vec4 q=texture2D(tF67,vT67.xy);if(q.a<0.42)discard;c*=q.rgb;}
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;
const FLN67=26;
function flPatch67(){const V=9,n=FLN67,pos=new Float32Array(n*V*3),nor=new Float32Array(n*V*3),B=new Float32Array(n*V*4),ix=[];const r=mulberry32(6703);
  for(let i=0;i<n;i++){const b=[(0.3+i*0.7548776662+(r()-0.5)*0.1+1)%1,(0.6+i*0.5698402910+(r()-0.5)*0.1+1)%1,(i+0.5)/n,r()],v0=i*V;
    // stem: a thin strip bent in the middle; head: a centre and four corners
    const q=[[-1,0,0,0],[1,0,0,0],[-1,0.55,0,0],[1,0.55,0,0],[0,1,0,0],[-1,1,1,-1],[1,1,1,-1],[1,1,1,1],[-1,1,1,1]];
    q.forEach((e,k)=>{pos.set([e[0],e[1],e[2]],3*(v0+k));nor.set([0,e[3],0],3*(v0+k));B.set(b,4*(v0+k))});
    ix.push(v0,v0+1,v0+2,v0+1,v0+3,v0+2,v0+2,v0+3,v0+4,v0+5,v0+6,v0+7,v0+5,v0+7,v0+8)}
  const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('aB',new THREE.BufferAttribute(B,4));g.setIndex(ix);return g}

initGrass=function(){if(G67.grp)return;const own={tA67:{value:MASK67.ta},tB67:{value:MASK67.tb},uT67:TREE_UNI.uTime,uQ67:{value:1},uWind67:U50.uWind50,uAut67:U56.uAut56,uWet67:U50.uWet50,uEnv67:{value:0},uSky67:{value:new THREE.Color()},uGnd67:{value:new THREE.Color()},
    uPl67:{value:new THREE.Vector3(0,-99,0)},uNC67:{value:0},uC67:GRASS_CARS.uC,uH67:GRASS_CARS.uH};G67.uni=own;
  const mk=(vs,fs,ex)=>{const u=THREE.UniformsUtils.merge([THREE.UniformsLib.lights,THREE.UniformsLib.fog]);Object.assign(u,own,ex||{});return new THREE.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:fs,lights:true,fog:true,side:THREE.DoubleSide})};
  G67.mat=mk(VS67,FS67);G67.matF=mk(VSF67,FSF67,{tF67:{value:flTex67()},uSp67:{value:FL67.map(q=>new THREE.Vector4(...q))}});
  G67.env={userData:{envK:1},envMapIntensity:1};ENV_MATS.push(G67.env);
  const g=G67.grp=new THREE.Group();g.name='grass67';g.userData.noMerge=true;
  // drawn before the ground, front patches first: the ground's costly shader is then skipped behind the blades
  G67.lod=G67.LV.map((l,i)=>{const L=inst67(patch67(l.n,l.s),G67.mat,[70,110,140,300,620][i],-5+i*0.1);g.add(L.m);return L});
  G67.fl=inst67(flPatch67(),G67.matF,420,-4);g.add(G67.fl.m);scene.add(g)};

// ---- per frame: which patches the camera sees ----
const _f67={pl:[0,1,2,3].map(()=>new THREE.Vector4()),m:new THREE.Matrix4()};
updateGrass=function(){if(!worldReady)return;const show=SET52.grass&&!(U50.uSnow50.value>0.5);if(!show){if(G67.grp)G67.grp.visible=false;return}
  if(!G67.grp){initGrass();setEnvInt67()}G67.grp.visible=true;const c=camera.position,uni=G67.uni;
  const gy=groundAt(c.x,c.z);if(c.y-gy>G67.R){G67.grp.visible=false;return}
  mask67(c.x,c.z,MASK67.q.length-MASK67.qi>2500?4:1.5);
  // sky light on a flat field, the same amounts the ground's own material gets
  {const e=G67.env.envMapIntensity*0.6*Math.PI,z=skyUni.uZen.value,h=skyUni.uHor.value,s=skyUni.uSun.value,k=0.05*Math.max(0,skyUni.uSunDir.value.y),H=hemi.color,B=hemi.groundColor,I=hemi.intensity;
    uni.uSky67.value.setRGB((z.r*0.88+h.r*0.12+s.r*k)*e+H.r*I,(z.g*0.88+h.g*0.12+s.g*k)*e+H.g*I,(z.b*0.88+h.b*0.12+s.b*k)*e+H.b*I);uni.uGnd67.value.setRGB(h.r*0.12*e+B.r*I,h.g*0.14*e+B.g*I,h.b*0.08*e+B.b*I)}
  if(P.mode==='foot'&&!S.ride)uni.uPl67.value.set(P.x,groundAt(P.x,P.y)>P.h-0.5?P.h:-99,P.y);else uni.uPl67.value.y=-99;
  let nc=0;for(let i=0;i<6;i++)if(GRASS_CARS.uC.value[i].x<9e5)nc=i+1;uni.uNC67.value=nc;
  // side planes of the view (left, right, bottom, top)
  camera.updateMatrixWorld();const e=_f67.m.copy(camera.matrixWorld).invert().premultiply(camera.projectionMatrix).elements;
  const pl=_f67.pl;[[1,0],[-1,0],[1,1],[-1,1]].forEach(([s,r],i)=>{const v=pl[i].set(e[3]+s*e[r],e[7]+s*e[4+r],e[11]+s*e[8+r],e[15]+s*e[12+r]);v.multiplyScalar(1/Math.hypot(v.x,v.y,v.z))});
  {const q=SET52.grass===0.5?0.4:1;if(uni.uQ67.value!==q){uni.uQ67.value=q;for(const L of G67.lod)L.g.setDrawRange(0,q===1?Infinity:Math.ceil(L.g.index.count/3*q)*3)}}
  const LV=G67.LV,R=G67.R,ci=Math.floor(c.x/2),cj=Math.floor(c.z/2),n=Math.ceil(R/2)+1,N=G67.N,M=MASK67;for(const L of G67.lod)L.n=0;G67.fl.n=0;
  for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const x=(ci+i)*2,y=(cj+j)*2;const dx=Math.max(0,x-c.x,c.x-x-2),dz=Math.max(0,y-c.z,c.z-y-2);if(dx*dx+dz*dz>R*R)continue;
    const a=(x%N+N)%N,b=(y%N+N)%N,k0=b*N+a,k1=b*N+(a+1)%N,k2=((b+1)%N)*N+a,k3=((b+1)%N)*N+(a+1)%N;const l=Math.max(M.len[k0],M.len[k1],M.len[k2],M.len[k3]);
    if(l<=0)continue;const h=(M.h[k0]+M.h[k1]+M.h[k2]+M.h[k3])/4;const rad=1.5+l,X=x+1,Y=h+l*0.5,Z=y+1;let out=false;for(let p=0;p<4&&!out;p++){const v=pl[p];if(v.x*X+v.y*Y+v.z*Z+v.w<-rad)out=true}if(out)continue;
    const dy=Math.max(0,Math.abs(c.y-Y)-l),d=Math.sqrt(dx*dx+dz*dz+dy*dy);if(d>R)continue;let v=LV.length-1;while(v>0&&d<LV[v].d)v--;
    let hs=Math.imul(ci+i,73856093)^Math.imul(cj+j,19349663);hs=(hs^(hs>>>13))>>>3&7;
    const put=L=>{if(L.n>=L.max)return;const o=L.n*3,A=L.I.array;A[o]=x;A[o+1]=y;A[o+2]=hs;L.n++};put(G67.lod[v]);
    // short turf is much denser than a meadow: a second patch, turned another way, where it is seen close up
    if(v<2&&l<0.28){hs^=5;put(G67.lod[v]);hs^=5}
    if(d<25&&Math.max(M.fl[k0],M.fl[k1],M.fl[k2],M.fl[k3])>0.02&&U56.uAut56.value<0.98)put(G67.fl)}
  G67.lod.concat(G67.fl).forEach((L,i)=>{L.g.instanceCount=L.n;L.m.visible=L.n>0;if(L.n){L.I.clearUpdateRanges&&L.I.clearUpdateRanges();L.I.updateRange={offset:0,count:L.n*3};L.I.needsUpdate=true}})};
function setEnvInt67(){try{applyTime()}catch(e){}}
{const _r=renderScene;renderScene=function(){try{updateGrass()}catch(e){if(!G67.err){G67.err=1;console.error('grass67',e)}if(G67.grp)G67.grp.visible=false}return _r.apply(this,arguments)}}
{const _r=renderReflection;renderReflection=function(){const g=G67.grp,v=g&&g.visible;if(g)g.visible=false;try{return _r.apply(this,arguments)}finally{if(g)g.visible=v}}}
// houses, pads and floors are built a while after the ground: look again when something new stands near
{let n0=0,t0=0;const _u=updateLife;updateLife=function(dt){_u.apply(this,arguments);if((t0-=dt)<0){t0=4;const n=scene.children.length+(A49.pads?A49.pads.length*1000:0);if(Math.abs(n-n0)>0&&G67.grp){n0=n;reset67()}}}}

// ---- the ground between the blades: shade under tall and dense grass, and a stronger close-up texture ----
{const _g=groundMat40;groundMat40=function(mat,wt){const r=_g.apply(this,arguments),_ob=mat.onBeforeCompile;
  mat.onBeforeCompile=function(sh,rr){_ob.call(this,sh,rr);sh.uniforms.tA67={value:MASK67.ta};sh.uniforms.tB67={value:MASK67.tb};sh.uniforms.uG67=GON67;
    sh.fragmentShader='uniform sampler2D tA67,tB67;uniform float uG67;\n'+sh.fragmentShader.replace('float h40=(',`
  if(uG67>0.5&&cd40<44.){vec4 a67=texture2D(tA67,p40/96.);float l67=texture2D(tB67,p40/96.).y;float k67=a67.a*wg*(1.-smoothstep(8.,40.,cd40)*0.75)*(1.-smoothstep(34.,44.,cd40));diffuseColor.rgb*=mix(vec3(1.),mix(vec3(0.66,0.68,0.6),vec3(0.36,0.38,0.3),smoothstep(0.12,0.34,l67)),k67);}
  float h40=(`)};
  const ck=mat.customProgramCacheKey;mat.customProgramCacheKey=function(){return ck.call(this)+'+g67'};return r}}
const GON67={value:0};
{const _r=renderScene;renderScene=function(){GON67.value=G67.grp&&SET52.grass&&!(U50.uSnow50.value>0.5)?1:0;return _r.apply(this,arguments)}}
// ---- winter: no grass at all, not on the special banks either (ditches, gun pits, sea wall verge, the redutt's roof), and no green reeds ----
{const _u=updateLife;let t=0;updateLife=function(dt){_u.apply(this,arguments);if((t-=dt)>0)return;t=0.5;const w=U50.uSnow50.value>0.5;if(REEDS)REEDS.visible=!w;
  if(w)for(const [m,a] of [[DITCH41.M&&DITCH41.M.m,1],[VMAT.get('pitGrass42'),1],[VMAT.get('skqVerge42'),1],[RD63.M&&RD63.M.grass,1],[farMat,1]])if(m)snowMat50(m,a)}}

// ---- the grass must always be there ----
// Older versions switched the grass off by themselves on a slow computer and saved that as a setting; bring it back once.
if(!SET52.g67){SET52.g67=1;SET52.grass=true;saveSet52()}
// a graphics card that refuses the grass shader gets a plainer one (no tree shadows or lamp light on the blades) instead of no grass
renderer.debug.onShaderError=(gl,pr,vs,fs)=>{console.error('shader error',(gl.getProgramInfoLog(pr)||'').slice(0,400),(gl.getShaderInfoLog(vs)||'').slice(0,600),(gl.getShaderInfoLog(fs)||'').slice(0,600));
  if(G67.mat&&!G67.plain&&/aI;/.test(gl.getShaderSource(vs)||'')){G67.plain=1;for(const m of [G67.mat,G67.matF]){m.defines={PLAIN67:1};m.needsUpdate=true}}};
