
// ================= renderer, sky, light, water =================
const GFX={high:true};try{if(localStorage.getItem('svea-gfx')==='low')GFX.high=false}catch(e){}
const canvas=$('#view');
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
const ANISO=Math.min(8,renderer.capabilities.getMaxAnisotropy());
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(50,1,0.3,14000);
scene.fog=new THREE.FogExp2(0xcdd0c8,0.00032);
const CLOCK={t:0};
// v62: RS62.s scales the drawing resolution (the canvas is stretched by CSS; menus and HUD stay sharp)
const RS62={s:0.5,min:0.5,max:1,load:0.5};
function resize(){const w=innerWidth,h=innerHeight;renderer.setPixelRatio(Math.min(devicePixelRatio,GFX.high?1.25:1)*RS62.s);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();if(reflRT){const s=GFX.high?0.5:0.35;reflRT.setSize(Math.max(64,Math.round(w*renderer.getPixelRatio()*s)),Math.max(64,Math.round(h*renderer.getPixelRatio()*s)))}if(typeof postRT!=='undefined'&&postRT)sizePost()}

// --- sky dome ---
const SKY_GLSL=`
uniform vec3 uZen,uHor,uSun,uSunDir;uniform float uTime,uCloud;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm2(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n2(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
vec3 skyCol(vec3 d,bool clouds){float h=d.y;vec3 col=mix(uHor,uZen,pow(smoothstep(-0.03,0.55,h),0.55));
  if(h<0.)col=mix(uHor,uHor*0.72,smoothstep(0.,-0.25,h));
  float sd=max(dot(d,uSunDir),0.);col+=uSun*(pow(sd,6.)*0.18+pow(sd,48.)*0.35);
  if(clouds&&h>0.){vec2 p=d.xz/(h+0.1)*0.9+vec2(uTime*0.004,uTime*0.0015);float c=fbm2(p*1.3);float c2=fbm2(p*3.1+5.);c=smoothstep(0.48,0.78,c*0.8+c2*0.25)*smoothstep(0.0,0.18,h)*uCloud;
    vec3 lit=mix(uHor*1.05,uSun*0.9+uZen*0.25,0.5+0.5*pow(sd,3.));vec3 shade=mix(uZen,uHor,0.55)*0.82;vec3 cc=mix(lit,shade,smoothstep(0.55,0.85,c2));col=mix(col,cc,c*0.85);}
  return col;}`;
const skyUni={uZen:{value:new THREE.Color()},uHor:{value:new THREE.Color()},uSun:{value:new THREE.Color()},uSunDir:{value:new THREE.Vector3(0,1,0)},uTime:{value:0},uCloud:{value:1}};
const skyMat=new THREE.ShaderMaterial({uniforms:skyUni,side:THREE.BackSide,depthWrite:false,fog:false,
  vertexShader:`varying vec3 vDir;void main(){vDir=position;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_Position.z=gl_Position.w*0.99999;}`,
  fragmentShader:SKY_GLSL+`varying vec3 vDir;void main(){vec3 d=normalize(vDir);vec3 col=skyCol(d,true);float sd=dot(d,uSunDir);col+=uSun*smoothstep(0.99955,0.9998,sd)*8.;gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`});
const sky=new THREE.Mesh(new THREE.SphereGeometry(6000,48,24),skyMat);sky.frustumCulled=false;sky.renderOrder=-10;scene.add(sky);
// environment map from a cloud-free copy of the sky
const envScene=new THREE.Scene();const envMat=skyMat.clone();envMat.uniforms=skyUni;envMat.fragmentShader=SKY_GLSL+`varying vec3 vDir;void main(){vec3 d=normalize(vDir);gl_FragColor=vec4(skyCol(d,false)*(d.y<0.?0.55:1.),1.);}`;
envScene.add(new THREE.Mesh(new THREE.SphereGeometry(50,32,16),envMat));
const pmrem=new THREE.PMREMGenerator(renderer);let envRT=null,envKey=-999;
function updateEnv(force){const k=Math.round(skyUni.uSunDir.value.y*60);if(!force&&k===envKey)return;envKey=k;const rt=pmrem.fromScene(envScene,0.02);if(envRT)envRT.dispose();envRT=rt;scene.environment=rt.texture}

// --- lights ---
const sunL=new THREE.DirectionalLight(0xffffff,3);sunL.castShadow=true;sunL.shadow.mapSize.set(2048,2048);
const SHR=70;Object.assign(sunL.shadow.camera,{left:-SHR,right:SHR,top:SHR,bottom:-SHR,near:5,far:900});sunL.shadow.bias=-0.0004;sunL.shadow.normalBias=0.04;
scene.add(sunL,sunL.target);
const hemi=new THREE.HemisphereLight(0xbcd0f0,0x4a4434,0.5);scene.add(hemi);

// sun position for 17 June 1994, 59.4 N 18.35 E, clock in CEST
function sunDirAt(hours){const lat=59.4*Math.PI/180,dec=23.4*Math.PI/180;const solar=hours-0.777;const H=(solar-12)*15*Math.PI/180;
  const el=Math.asin(Math.sin(lat)*Math.sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(H));const az=Math.atan2(Math.sin(H),Math.cos(H)*Math.sin(lat)-Math.tan(dec)*Math.cos(lat));
  return new THREE.Vector3(-Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el))}
const C3=h=>new THREE.Color(h);
// keyed by sun elevation in degrees
// keyed by sun elevation in degrees. Midsummer at 59.4 N: the sun only dips to about -7 degrees,
// so the night is a short blue twilight and sunset and sunrise glow for hours.
const LIGHTK=[
 [-8, C3(0x1a2848),C3(0x5c5c84),C3(0x8ea0d0),0.36,C3(0x96acd8),C3(0x262830),0.46,C3(0x3a4460),1.25,0.6],
 [-5, C3(0x26375e),C3(0xb07a7c),C3(0xb0a0c8),0.55,C3(0xa8b2d8),C3(0x2c2a32),0.5,C3(0x6a5c74),1.12,0.72],
 [-2, C3(0x2e4170),C3(0xd8845c),C3(0xff7a48),0.95,C3(0xbcaec8),C3(0x40343a),0.48,C3(0x9a7072),1.05,0.8],
 [1,  C3(0x3a5285),C3(0xf09a62),C3(0xff8440),1.5,C3(0xc8b0c0),C3(0x4c3a30),0.46,C3(0xb88070),1.0,0.86],
 [6,  C3(0x46659a),C3(0xf0bf88),C3(0xffa95e),2.4,C3(0xc6c8d6),C3(0x5a4a38),0.5,C3(0xd4b490),0.95,0.95],
 [14, C3(0x4a72ad),C3(0xd8d6c8),C3(0xffdcaa),3.0,C3(0xb8cce6),C3(0x5a5040),0.55,C3(0xcfd0c8),0.92,1],
 [40, C3(0x3e6db0),C3(0xbfd2e2),C3(0xfff2e0),3.3,C3(0xa8c4ea),C3(0x5a5444),0.6,C3(0xbccad6),0.88,1]];
const _c1=new THREE.Color(),_v1=new THREE.Vector3();
const TOD={el:0,night:0,dir:new THREE.Vector3(0,1,0)};
function applyTime(){const h=(S.time%1440)/60;const d=sunDirAt(h);TOD.dir.copy(d);const el=Math.asin(d.y)*180/Math.PI;TOD.el=el;
  let i=0;while(i<LIGHTK.length-2&&LIGHTK[i+1][0]<=el)i++;const a=LIGHTK[i],b=LIGHTK[i+1];const t=clamp((el-a[0])/(b[0]-a[0]),0,1);
  skyUni.uZen.value.copy(a[1]).lerp(b[1],t);skyUni.uHor.value.copy(a[2]).lerp(b[2],t);skyUni.uSun.value.copy(a[3]).lerp(b[3],t).multiplyScalar(el<-2?0.15:el<3?0.8:0.6);
  const sd=d.clone();if(sd.y<0.06){sd.y=0.06;sd.normalize()}skyUni.uSunDir.value.copy(d);
  sunL.color.copy(a[3]).lerp(b[3],t);sunL.intensity=lerp(a[4],b[4],t);
  // below the horizon the "sun" light comes from the bright northern sky instead
  TOD.lightDir=el>1?d.clone():new THREE.Vector3(d.x,0.35,d.z).normalize();
  hemi.color.copy(a[5]).lerp(b[5],t);hemi.groundColor.copy(a[6]).lerp(b[6],t);hemi.intensity=lerp(a[7],b[7],t);
  scene.fog.color.copy(a[8]).lerp(b[8],t);renderer.toneMappingExposure=lerp(a[9],b[9],t);setEnvInt(lerp(a[10],b[10],t));
  TOD.night=1-sstep(-6.6,-0.5,el);
  M_FACADE_UNI.uNight.value=TOD.night;M_LAMP.emissiveIntensity=TOD.night*4;
  waterUni.uSunCol.value.copy(sunL.color).multiplyScalar(el>-1?sunL.intensity*0.6:0.05);
  waterUni.uFogCol.value.copy(scene.fog.color);
  updateEnv(false);
}

// --- water ---
function makeWaterNormals(){const N=256,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');const img=g.createImageData(N,N);const H=new Float32Array(N*N);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let v=0;v+=NT[((y*2)&255)*256+((x*2)&255)]*0.5;v+=NT[((y*5+31)&255)*256+((x*5+17)&255)]*0.3;v+=NT[((y*11+7)&255)*256+((x*11+99)&255)]*0.2;H[y*N+x]=v}
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const hx=H[y*N+((x+1)&255)]-H[y*N+((x+255)&255)],hy=H[((y+1)&255)*N+x]-H[((y+255)&255)*N+x];let nx=-hx*6,ny=-hy*6,nz=1;const l=Math.hypot(nx,ny,nz);const k=4*(y*N+x);img.data[k]=(nx/l*0.5+0.5)*255;img.data[k+1]=(ny/l*0.5+0.5)*255;img.data[k+2]=(nz/l*0.5+0.5)*255;img.data[k+3]=255}
  g.putImageData(img,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.NoColorSpace;t.anisotropy=ANISO;return t}
let reflRT=null;
const reflCam=new THREE.PerspectiveCamera();
const waterUni=Object.assign({},THREE.UniformsLib.fog,{tRefl:{value:null},tNorm:{value:null},tDepth:{value:null},uRefl:{value:0},uReflMat:{value:new THREE.Matrix4()},uTime:{value:0},
  uSunCol:{value:new THREE.Color()},uFogCol:{value:new THREE.Color()},uReg:{value:new THREE.Vector4()}});
Object.assign(waterUni,{uZen:skyUni.uZen,uHor:skyUni.uHor,uSun:skyUni.uSun,uSunDir:skyUni.uSunDir,uCloud:skyUni.uCloud});
const waterMat=new THREE.ShaderMaterial({uniforms:waterUni,transparent:true,fog:true,depthWrite:true,
  vertexShader:`varying vec3 vW;varying vec4 vR;uniform mat4 uReflMat;
  #include <fog_pars_vertex>
  void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vR=uReflMat*w;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
  }`,
  fragmentShader:SKY_GLSL+`uniform sampler2D tRefl,tNorm,tDepth;uniform float uRefl;uniform vec3 uSunCol;uniform vec4 uReg;varying vec3 vW;varying vec4 vR;
  #include <fog_pars_fragment>
  void main(){vec2 p=vW.xz;float t=uTime;
    vec3 n1=texture2D(tNorm,p*0.045+vec2(t*0.011,t*0.006)).xyz*2.-1.;vec3 n2=texture2D(tNorm,p*0.011-vec2(t*0.004,-t*0.007)).xyz*2.-1.;vec3 n3=texture2D(tNorm,p*0.17+vec2(-t*0.02,t*0.03)).xyz*2.-1.;
    vec3 nn=normalize(n1*0.55+n2*0.8+n3*0.25+vec3(0.,0.,1.2));vec3 N=normalize(vec3(nn.x*0.5,nn.z,nn.y*0.5));
    vec3 V=normalize(cameraPosition-vW);float dist=length(cameraPosition-vW);
    float fr=0.02+0.98*pow(1.-max(dot(N,V),0.),5.);fr=clamp(fr,0.,1.);
    vec3 R=reflect(-V,N);if(R.y<0.02)R.y=0.02;
    vec3 refl=skyCol(normalize(R),true);
    if(uRefl>0.5){vec2 uv=vR.xy/vR.w*0.5+0.5;uv+=N.xz*0.05*clamp(60./dist,0.15,1.);vec3 rc=texture2D(tRefl,uv).rgb;refl=rc;}
    vec2 du=(p-uReg.xy)/uReg.zw;float depth=texture2D(tDepth,du).r*6.375;
    vec3 deep=mix(uHor,uZen,0.5)*vec3(0.16,0.22,0.24)+vec3(0.004,0.012,0.014);vec3 shallow=vec3(0.11,0.13,0.09)*(0.4+0.6*length(uSunCol)/3.);
    vec3 body=mix(shallow,deep,smoothstep(0.2,4.5,depth));
    float sd=max(dot(R,uSunDir),0.);vec3 spec=uSunCol*(pow(sd,600.)*6.+pow(sd,60.)*0.25);
    vec3 col=mix(body,refl,fr)+spec;
    float a=mix(0.45,0.97,smoothstep(0.,2.2,depth));a=max(a,fr);a=clamp(a+smoothstep(80.,600.,dist),0.,1.);
    float foam=(1.-smoothstep(0.,0.35,depth))*smoothstep(0.45,0.75,texture2D(tNorm,p*0.25+t*0.02).r);col+=vec3(0.5)*foam*0.25*length(uSunCol)/2.;
    gl_FragColor=vec4(col,a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  }`});
const water=new THREE.Mesh(new THREE.PlaneGeometry(30000,30000,1,1).rotateX(-Math.PI/2),waterMat);water.renderOrder=5;water.frustumCulled=false;scene.add(water);

function initWater(){waterUni.tNorm.value=makeWaterNormals();
  const w=Math.floor(CW/2),h=Math.floor(CHH/2);const a=new Uint8Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=REG.x0+(i+0.5)*10,y=REG.y0+(j+0.5)*10;a[j*w+i]=clamp(Math.round(-groundAt(x,y)*40),0,255)}
  const t=new THREE.DataTexture(a,w,h,THREE.RedFormat,THREE.UnsignedByteType);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;waterUni.tDepth.value=t;
  waterUni.uReg.value.set(REG.x0,REG.y0,w*10,h*10);
  reflRT=new THREE.WebGLRenderTarget(256,256,{type:THREE.HalfFloatType});waterUni.tRefl.value=reflRT.texture;resize()}
const _rp=new THREE.Vector3(),_rt=new THREE.Vector3(),_bias=new THREE.Matrix4().set(0.5,0,0,0.5, 0,0.5,0,0.5, 0,0,0.5,0.5, 0,0,0,1);
const reflPlane=[new THREE.Plane(new THREE.Vector3(0,1,0),0.15)];
function renderReflection(){if(!GFX.high||!reflRT){waterUni.uRefl.value=0;return}
  reflCam.copy(camera);_rp.copy(camera.position);_rp.y=-_rp.y;camera.getWorldDirection(_rt);_rt.y=-_rt.y;_rt.add(_rp);reflCam.position.copy(_rp);reflCam.up.set(0,1,0);reflCam.lookAt(_rt);reflCam.updateMatrixWorld();
  reflCam.projectionMatrix.copy(camera.projectionMatrix);
  waterUni.uReflMat.value.copy(reflCam.projectionMatrix).multiply(reflCam.matrixWorldInverse);
  water.visible=false;const fogD=scene.fog.density;renderer.clippingPlanes=reflPlane;HIDE_IN_REFL.forEach(o=>o.visible=false);
  renderer.setRenderTarget(reflRT);renderer.clear();renderer.render(scene,reflCam);renderer.setRenderTarget(null);
  renderer.clippingPlanes=[];water.visible=true;HIDE_IN_REFL.forEach(o=>o.visible=true);waterUni.uRefl.value=1}
const HIDE_IN_REFL=[];
const ENV_MATS=[];function setEnvInt(v){for(const m of ENV_MATS)m.envMapIntensity=v*(m.userData.envK||1)}
