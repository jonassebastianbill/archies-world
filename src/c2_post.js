
// ================= painted look: post-process =================
// Scene renders into an HDR target; one full-screen pass paints it: an 8-sector
// Kuwahara filter flattens detail into brush-like patches, soft ink lines follow
// depth edges, then colour grading, tone mapping and paper grain.
let postRT=null;const POST={on:true};
const postUni={tCol:{value:null},tDep:{value:null},uRes:{value:new THREE.Vector2(1,1)},uRad:{value:3.2},uNear:{value:0.3},uFar:{value:14000},uInk:{value:0},uNight:{value:0},uTime:{value:0}};
const postMat=new THREE.ShaderMaterial({uniforms:postUni,depthTest:false,depthWrite:false,
  vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`
uniform sampler2D tCol,tDep;uniform vec2 uRes;uniform float uRad,uNear,uFar,uInk,uNight,uTime;varying vec2 vUv;
float hp(vec2 p){p=fract(p*vec2(443.897,441.423));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hp(i),hp(i+vec2(1,0)),f.x),mix(hp(i+vec2(0,1)),hp(i+vec2(1,1)),f.x),f.y);}
float linD(vec2 uv){float z=texture2D(tDep,uv).x;return uNear*uFar/(uFar-z*(uFar-uNear));}
vec3 tm(vec3 c){return c/(1.+dot(c,vec3(0.2126,0.7152,0.0722)));}
void main(){
  vec2 px=1./uRes;
  // brush wobble: bend the lookup a little so edges look hand painted
  vec2 wob=vec2(0.);
  vec2 uv=vUv+wob;
  vec3 c0=texture2D(tCol,uv).rgb;
  // 8-sector Kuwahara
  float wsum=0.;vec3 acc=vec3(0.);
  for(int k=0;k<8;k++){
    vec3 mk=tm(c0),sk=mk*mk;float n=1.;vec3 cm=c0;
    for(int j=0;j<2;j++)for(int r=1;r<=3;r++){
      float a=(float(k)+0.25+0.5*float(j))*0.785398;float rr=uRad*float(r)/3.;
      vec2 o=vec2(cos(a),sin(a))*rr*px;vec3 c=texture2D(tCol,uv+o).rgb;vec3 t=tm(c);mk+=t;sk+=t*t;cm+=c;n+=1.;}
    mk/=n;sk=sk/n-mk*mk;cm/=n;float v=sk.r+sk.g+sk.b;float w=pow(v*100.+0.01,-2.5);acc+=cm*w;wsum+=w;}
  vec3 col=wsum>1e-6?acc/wsum:c0;
  // ink lines on depth edges (relative, so near and far both get lines)
  if(uInk>0.){vec2 ip=px*1.6;float d=linD(vUv);float dl=linD(vUv-vec2(ip.x,0.)),dr=linD(vUv+vec2(ip.x,0.)),du=linD(vUv+vec2(0.,ip.y)),dd=linD(vUv-vec2(0.,ip.y));
    float e=(abs(dl+dr-2.*d)+abs(du+dd-2.*d))/max(d,0.5);float edge=smoothstep(0.02,0.07,e)*(1.-smoothstep(700.,3000.,d));
    edge*=0.75+0.5*vn(vUv*uRes*0.11);col=mix(col,col*vec3(0.22,0.19,0.22),edge*0.9*uInk);}
  // grade: warm lights, cool violet shadows, a touch more colour
  float L=dot(col,vec3(0.2126,0.7152,0.0722));col=mix(vec3(L),col,1.2);
  // soft cel banding of the light, like gouache on an old cartoon background
  float Lt=L/(1.+L);float b=floor(Lt*7.)/7.;float fb=smoothstep(0.35,0.65,fract(Lt*7.));float Lq=min(b+fb/7.,0.97);col*=mix(1.,(Lq/(1.-Lq+1e-3))/max(L,1e-4),0.0);
  vec3 tint=mix(vec3(0.93,0.95,1.06),vec3(1.05,1.0,0.92),smoothstep(0.02,0.5,L));col*=mix(tint,vec3(1.),uNight*0.5);col=col*1.12+vec3(0.016,0.014,0.012)*(1.-uNight*0.7);
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  // paper / canvas grain and a soft vignette, after tone mapping
  vec2 q=vUv*uRes;float g=vn(q*0.5)*0.5+vn(q*0.13+3.1)*0.35+vn(q*1.3)*0.15;
  gl_FragColor.rgb*=0.955+0.09*g;
  vec2 cv=vUv-0.5;gl_FragColor.rgb*=1.-dot(cv,cv)*0.42;
}`});
// v62: a lighter painted filter for low graphics: 4 sectors x 2 taps instead of 8 x 6 (same look, a sixth of the texture reads)
const postMatLo=postMat.clone();postMatLo.uniforms=postUni;
postMatLo.fragmentShader=postMat.fragmentShader.replace('for(int k=0;k<8;k++)','for(int k=0;k<4;k++)').replace('for(int j=0;j<2;j++)for(int r=1;r<=3;r++)','for(int j=0;j<1;j++)for(int r=1;r<=2;r++)')
  .replace('float a=(float(k)+0.25+0.5*float(j))*0.785398;float rr=uRad*float(r)/3.;','float a=(float(k)+0.5)*1.570796;float rr=uRad*float(r)/2.;');
const postScene=new THREE.Scene(),postCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);let postQuad=null;
{const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),postMat);q.frustumCulled=false;postScene.add(q);postQuad=q}
function sizePost(){const w=Math.max(2,Math.round(innerWidth*renderer.getPixelRatio())),h=Math.max(2,Math.round(innerHeight*renderer.getPixelRatio()));
  // v62: no multisampling on low graphics (the filter smooths the edges anyway)
  const smp=GFX.high&&renderer.capabilities.isWebGL2?4:0;if(postRT&&postRT.samples!==smp){postRT.depthTexture.dispose();postRT.dispose();postRT=null}
  if(!postRT){const dt=new THREE.DepthTexture(w,h);dt.type=THREE.UnsignedIntType;
    postRT=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,depthTexture:dt,depthBuffer:true,samples:smp});
    postRT.texture.minFilter=postRT.texture.magFilter=THREE.LinearFilter;postUni.tCol.value=postRT.texture;postUni.tDep.value=dt}
  else postRT.setSize(w,h);postUni.uRes.value.set(w,h);postUni.uRad.value=GFX.high?1.6:1.2}
function renderScene(){if(!POST.on){renderer.setRenderTarget(null);renderer.render(scene,camera);return}
  if(!postRT)sizePost();postQuad.material=GFX.high?postMat:postMatLo;postUni.uNear.value=camera.near;postUni.uFar.value=camera.far;postUni.uTime.value=CLOCK.t;postUni.uNight.value=TOD.night||0;
  renderer.setRenderTarget(postRT);renderer.render(scene,camera);renderer.setRenderTarget(null);renderer.render(postScene,postCam)}
