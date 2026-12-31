// ===== Version 70: real clothes. The garments are sewn and draped over his body beforehand (tools/sew70/), so folds, collars, lapels, hems,
// pockets and buttons are shapes and not paint. cloth70/*.bin holds one mesh for each outfit, bound to the same bones as his skin. =====
const CL70={bin:{},tried:{},mats:{},tex:null,uPat:{value:null},uPatOn:{value:0},uRb:{value:new THREE.Color(0.05,0.11,0.28)},uFro:{value:new THREE.Vector2()},pat:{}};
const CL70KIND={suit:1,swim:2,dress:3,ski:4,shell:5,denim:6,disco:7,sneakers:11,leather:12,boots:13,robe:20};
// threads (red), a loose crumple of soft creases (green) and slow unevenness in the dye (blue); the picture repeats without seams
function cl70Tex(){if(CL70.tex)return CL70.tex;const N=512,r=mulberry32(701),d=new Uint8Array(N*N*4),cr=new Float32Array(N*N),cl=new Float32Array(N*N);
  const noise=(cells,seed)=>{const q=mulberry32(seed),g=Float32Array.from({length:cells*cells},()=>q());return (x,y)=>{const u=x/N*cells,v=y/N*cells,i=Math.floor(u),j=Math.floor(v),f=u-i,h=v-j,a=f*f*(3-2*f),b=h*h*(3-2*h),G=(p,s)=>g[((s%cells)+cells)%cells*cells+((p%cells)+cells)%cells];return (G(i,j)*(1-a)+G(i+1,j)*a)*(1-b)+(G(i,j+1)*(1-a)+G(i+1,j+1)*a)*b}};
  const n1=noise(5,1),n2=noise(11,2),n3=noise(23,3),n4=noise(7,4),n5=noise(47,5),fine=noise(256,6);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const w=n4(x,y)*40,a=n1(x+w,y+w*0.5),b=n2(x+w,y-w),c=n3(x-w*0.6,y);
    // folded ridges: where the noise crosses its middle the cloth has a crease
    // soft, uneven hollows and ridges, a little sharper on top like cloth that has been sat in
    const f=v=>{const q=1-Math.abs(2*v-1);return q*q*(3-2*q)};cr[y*N+x]=0.34*a+0.2*b+0.28*f(a)+0.18*f(b);cl[y*N+x]=0.45*n2(y,x)+0.3*n3(x,y)+0.25*n5(x,y);
    // over-two-under-two twill, 128 threads across
    const u=(x%8)/8,v=(y%8)/8,i=x>>2,j=y>>2,over=((i+j)&3)<2,t=over?Math.sin(Math.PI*((x%4)+0.5)/4):Math.sin(Math.PI*((y%4)+0.5)/4);const k=(y*N+x)*4;
    d[k]=clamp(90+t*(over?120:62)+(fine(x,y)-0.5)*70,0,255);d[k+1]=clamp(cr[y*N+x]*235,0,255);d[k+2]=clamp(cl[y*N+x]*255,0,255);d[k+3]=255}
  const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=ANISO;t.needsUpdate=true;return CL70.tex=t}
const CL70_GLSL=`
uniform float uKind;uniform float uBoot70;uniform sampler2D uTx;uniform sampler2D uPat;uniform float uPatOn;uniform vec3 uRb;uniform vec2 uFro;varying vec3 vR;varying vec3 vM;varying float vPart;varying float vEdge;varying float vAo;
float gH,gRo,gMe,gWv,gCr,gSh;vec3 gC;
vec3 g2(float a,float b,float c){return pow(vec3(a,b,c),vec3(2.2));}
float aa(float d){float w=max(fwidth(d),1e-4);return smoothstep(-w,w,d);}
float ln(float d,float w){float f=fwidth(d)+1e-4;return (1.-smoothstep(w,w+f,abs(d)))*min(1.,2.*w/f+.15);}
void seam(float d,float m){gH-=.09*m*(1.-smoothstep(0.,.42,abs(d)));gC*=1.-.45*m*ln(d,.07);}
void topst(float d,float s,vec3 c,float m){float f=fwidth(s)*2.4;float da=mix(aa(.32-abs(fract(s*2.4)-.5)),.62,smoothstep(.25,.6,f));float l=ln(d,.055)*m;gC=mix(gC,c,l*da*.85);gH-=.035*m*(1.-smoothstep(0.,.2,abs(d)));}
void lay(float d){gH+=.10*smoothstep(-.12,.12,d);gC*=1.-.4*(1.-smoothstep(0.,.3,-d))*step(d,0.);}// the edge of a layer lying on top where d>0
void denim(vec3 r,float part,float wash){float x=r.x,y=r.y,z=r.z,ax=abs(x);vec4 t=texture2D(uTx,vec2(x+z,y)*.031);
 gC=mix(g2(.115,.16,.27),g2(.40,.50,.63),wash);gC*=.80+.4*t.b;gWv=1.;gCr=.55;gRo=.92;gSh=.25;}
void jeans(vec3 r,float part,float wash){float x=r.x,y=r.y,z=r.z,ax=abs(x);denim(r,part,wash);vec3 st=g2(.72,.47,.2);float fr=step(-5.8,z),bk=1.-fr;
 float lf=smoothstep(-6.,-2.,z);vec4 t=texture2D(uTx,vec2(x,y)*.021+.3);
 gC=mix(gC,g2(.44,.54,.66),lf*(.42*exp(-pow((y-68.)/12.,2.)-pow((ax-9.5)/4.8,2.))+.34*exp(-pow((y-50.)/5.5,2.)-pow((ax-9.)/4.5,2.)))*(.6+.8*t.b));
 float wh=lf*exp(-pow((y-83.+(ax-8.)*.35)/5.,2.))*smoothstep(1.5,5.,ax);float q=fract((y+ax*.5)*.36+t.b*.9);gC=mix(gC,g2(.42,.52,.65),wh*.26*smoothstep(.55,.8,q)*smoothstep(1.,.86,q));gH+=wh*.025*sin(q*6.283);
 if(part<9.5){float sd=z+5.8;if(y<88.){if(ax>8.8){seam(sd,1.);topst(sd-.55,y,st,.8);}else if(y<80.)seam(sd,.8);}
  gC=mix(gC,g2(.45,.54,.66),.3*(1.-smoothstep(0.,.5,abs(y-26.3))));topst(y-28.,x*1.+z,st,step(y,40.));lay(28.2-y);
  if(y>84.){if(fr>.5){float d=y>88.5?x-3.1:(length(vec2(x,y-88.5))-3.1);float on=step(-.3,x)*step(85.,y);seam(x,step(85.,y));topst(d,y+x,st,on);topst(d+.45,y+x,st,on);
    vec2 e=vec2((ax-14.6)/7.6,(y-98.)/9.2);float k=(1.-length(e))*7.6;gC*=1.-.3*ln(k,.12);lay(-k);topst(k+.35,ax+y,st,step(88.5,y));topst(k+.8,ax+y,st,step(88.5,y));}
   else{float yk=90.5+ax*.33;lay(y-yk);topst(y-yk-.35,x,st,1.);topst(y-yk-.8,x,st,1.);seam(x,step(y,yk));topst(x-.4,y,st,step(y,yk));}}}
 else{topst(vEdge-.3,x+y,st,1.);topst(vEdge-.85,x+y,st,step(part,14.5));gC=mix(gC,g2(.46,.55,.67),.35*(1.-smoothstep(0.,.35,vEdge)));}}
// shoes: vR.x runs from the heel to the toes, y up from the ground, z across
void shoe(){float x=vR.x,y=vR.y,z=vR.z,k=uKind,p=vPart;vec4 t=texture2D(uTx,vec2(x+y,z)*.05);gWv=.10;gCr=.16;gSh=.05;
 if(k<11.5){vec3 w=g2(.90,.89,.86),bl=g2(.07,.17,.46);gRo=.48;gC=w*(.93+.1*t.b);
  if(p<.5){gC*=.97;topst(x-13.5-(y-4.)*.8,y,w*.6,0.);if(x>19.5&&x<23.6&&abs(z+.15)<2.6&&y>4.2){vec2 q=fract(vec2(x,z)*1.45)-.5;float d=1.-smoothstep(.16,.24,length(q));gC*=1.-.7*d;gH-=.05*d;}}
  else if(p<2.5){if(p>1.5)gC=bl*(.9+.2*t.b);topst(vEdge-.28,x+y+z,p>1.5?bl*1.8:w*.62,1.);topst(vEdge-.55,x+y+z,p>1.5?bl*1.8:w*.62,step(p,1.5));if(p<1.5&&x<20.5){vec3 fn=normalize(cross(dFdx(vR),dFdy(vR))+1e-9);float q=length(vec2(fract(x/1.33-.12)-.5,(abs(z+.1)-1.95)/1.33))+step(abs(fn.y),.45);gC=mix(gC,vec3(.02),1.-smoothstep(.14,.2,q));gH-=.05*(1.-smoothstep(.16,.26,q));}}
  else if(p<3.5){gC=w*.9;gRo=.85;gWv=1.;if(y>9.6&&abs(z)<1.5&&x<11.)gC=mix(gC,bl,aa(y-10.)*aa(11.6-y)*aa(1.3-abs(z)));}
  else if(p<4.5){gC=g2(.93,.93,.91);gRo=.9;gWv=1.;float q=sin((x+z*1.7)*16.);gH+=.012*q;gC*=.93+.07*q;}
  else if(p<5.5){gC=bl*.9;gRo=.9;gWv=1.;gSh=.4;}
  else{gC=g2(.90,.89,.85);gRo=.62;float hi=y-1.3*pow(clamp((x/29.6-.78)/.22,0.,1.),2.);if(hi<.55)gC=g2(.42,.27,.14);else if(abs(hi-1.05)<.13)gC=bl;else if(hi>1.25){float q=sin((x+z)*9.);gH+=.02*q*step(1.7,hi)*step(hi,2.1);}gC*=.86+.14*smoothstep(.0,1.2,y);gC=mix(gC,g2(.45,.40,.33),.22*smoothstep(1.4,.2,y)*t.b);}
  return;}
 if(k<12.5){gC=g2(.045,.042,.045)*(.8+.4*t.b);gRo=.24;gWv=.0;gCr=.10;gSh=.0;vec3 st=g2(.13,.12,.12);
  if(p<.5){gRo+=.12*smoothstep(3.,.6,abs(x-19.8));}
  else if(p<1.5){topst(vEdge-.22,x+z+y,st,1.);topst(vEdge-.42,x+z+y,st,1.);if(x<16.6&&x>11.&&abs(z)<2.6){vec3 fn=normalize(cross(dFdx(vR),dFdy(vR))+1e-9);float q=length(vec2(fract(x/1.184-.13)-.5,(abs(z+.1)-1.62)/1.184))+step(abs(fn.y),.45);gC=mix(gC,vec3(.0),1.-smoothstep(.10,.15,q));gH-=.05*(1.-smoothstep(.12,.2,q));}if(x>22.)gRo=.15;}
  else if(p<3.5){gRo=.4;}else if(p<4.5){gC=g2(.05,.05,.05);gRo=.75;gH+=.012*sin((x+z*1.7)*22.);}
  else{gC=g2(.09,.07,.06);gRo=.55;if(p>6.5){float q=abs(fract(y/.8)-.5);seam(q*.8,.5);}}
  return;}
 gC=g2(.13,.21,.10)*(.9+.2*t.b);gRo=.36;gCr=.12;gWv=0.;gC=mix(gC,g2(.33,.30,.22),.35*smoothstep(7.,1.5,y)*t.b);if(p>.5&&p<1.5){gC*=.8;gRo=.42;lay(.25-vEdge);}if(p>5.5){gC=g2(.30,.22,.11)*(.8+.3*t.b);gRo=.7;gC=mix(gC,g2(.10,.09,.07),step(y,.9));if(y<1.)gH+=.06*sin(x*4.);}else if(p<.5&&y<14.)seam(z*.5+.0,step(x,1.8)*.6);
}
float hs70(vec3 q){return fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5453);}
// terry cloth: small loops standing close together, every one leaning its own way (x: how light, y: how high)
vec2 terry70(vec3 q){q/=.21;vec3 c=floor(q);float b=9.,h=0.;for(int i=0;i<8;i++){vec3 o=vec3(float(i&1),float((i>>1)&1),float((i>>2)&1)),n=floor(q-.5)+o;float r=hs70(n);vec3 e=q-n-.5-(vec3(r,fract(r*7.3),fract(r*17.7))-.5)*.7;float d=dot(e,e);if(d<b){b=d;h=fract(r*31.);}}return vec2(.5+.5*h,1.-min(1.,b*1.5));}
void garment(){float x=vR.x,y=vR.y,z=vR.z,ax=abs(x),k=uKind,p=vPart;float fr=step(-7.,z);gH=0.;gRo=.85;gMe=0.;gWv=1.;gCr=.4;gSh=.2;gC=vec3(.5);vec4 t=texture2D(uTx,vec2(x+z,y)*.027);if(k>19.5){// the dressing gown: thick brushed cotton in a herringbone weave, darker cord along the edges
  float s=p>.5&&p<1.5?atan(z+11.,y-(161.6-ax*.58))*7.:x+z*.8,c=floor(s/1.7),q=fract((y*1.0+(mod(c,2.)<.5?1.:-1.)*fract(s/1.7)*1.7)*1.15);float hb=mix(aa(q-.5),.5,smoothstep(.2,.8,fwidth(y+s)*1.15));
  gC=uRb*(.84+.18*t.b)*(1.+(uPatOn>.5?.08:.26)*(hb-.5));gH+=.012*hb;gRo=.96;gWv=.9;gCr=.75;gSh=.75;
  float ed=.42,be=.55;if(uFro.x>.5){// frotte: loops instead of a weave, flat woven bands at the edges
    float far=smoothstep(.10,.34,fwidth(x)+fwidth(y)+fwidth(z)),sm=texture2D(uTx,vec2(x+z,y)*.011).b;vec2 l=mix(terry70(vR),vec2(.75,.55),far);bool band=p>5.5&&vEdge<1.;
    gC=uRb*(uPatOn>.5?1.:.93+.12*(sm-.5));gC*=.70+.22*l.x+.20*l.y;gC*=1.+.10*far*(t.b-.5);gH+=(.075*l.y+.05*sm)*(1.-far);gRo=1.;gSh=1.;ed=.86;be=.93;
    if(uFro.y>.0){// worn for years: greyed at the hem, cuffs, pockets and seat, yellowed at the neck, and a few old spills
      float n1=texture2D(uTx,vec2(x*.9+z*.6,y)*.019+.31).b,n2=texture2D(uTx,vec2(x-z,y*1.1)*.047+.7).b,n=.45+1.1*(n1*.65+n2*.35);
      float g=.55*smoothstep(72.,50.,y)+.75*smoothstep(43.,51.,ax)+.34*fr*smoothstep(7.,0.,length(vec2(ax-11.4,(y-92.)*.9)))+.30*(1.-fr)*smoothstep(17.,3.,length(vec2(x,(y-84.)*.8)))+.16;
      gC=mix(gC,gC*vec3(.70,.655,.575),clamp(g*n,0.,.85)*uFro.y);
      float ne=smoothstep(149.,157.,y)*smoothstep(16.,9.,ax);gC=mix(gC,gC*vec3(.86,.76,.55),clamp(ne*n,0.,.8)*uFro.y);
      float s1=length(vec2(x-9.6,(y-124.)*.8))+1.5*(n2-.5),s2=length(vec2(x+6.8,(y-113.)*.7))+1.2*(n1-.5),s3=length(vec2(x-5.5,(y-70.)*.6))+1.6*(n2-.5);
      float st=(smoothstep(2.5,.7,s1)*(.7+.3*smoothstep(1.,1.8,s1))+.7*smoothstep(1.7,.3,s2)*(.5+.5*smoothstep(.4,1.,s2))+.8*smoothstep(3.1,.8,s3)*(.7+.3*smoothstep(1.3,2.3,s3)))*fr;
      gC=mix(gC,gC*vec3(.74,.60,.42),clamp(st,0.,1.)*.85*uFro.y);}
    if(band&&vEdge>.45){gC*=.97+.06*sin(vEdge*40.);gH-=.03;}}
  if(p<.5){seam(z+7.5,.7*step(ax,20.));if(fr<.5)seam(x,step(y,100.)*.5);topst(vEdge-1.6,x+y,gC*.6,step(1.,vEdge)*.9);}
  else if(p>5.5&&p<13.5){float e=1.-smoothstep(.32,.40,vEdge);gC=mix(gC,mix(uRb,gC,step(.5,uFro.x))*ed,e);gH+=.09*sqrt(max(0.,1.-pow((vEdge-.18)/.22,2.)));topst(vEdge-.75,x+y,gC*.6,1.);}
  else if(p>13.5){gC*=be;topst(vEdge-.35,x+y,gC*.6,1.);}
  return;}
 if(k>10.5){shoe();return;}
 if(p>8.5&&p<9.5){// buttons: vR is the place on the button
  float d=length(vR.xy);float ho=min(length(abs(vR.xy)-.2),9.);gWv=0.;gCr=0.;gRo=.35;gSh=0.;
  if(k>5.5&&k<6.5){gC=g2(.72,.5,.3);gMe=.9;gRo=.42;gH=.05*sin(d*16.);gC*=.75+.25*smoothstep(.1,.6,abs(d-.62));return;}
  gC=k<1.5?g2(.10,.085,.08):k>6.5?g2(.90,.89,.85):g2(.9,.9,.9);gC*=1.-.75*(1.-smoothstep(.07,.11,ho));gC*=.8+.2*smoothstep(0.,.1,abs(d-.68));return;}
 if(p>9.5&&p<10.5){gC=g2(.25,.145,.075)*(.85+.3*t.b);gRo=.42;gWv=.12;gCr=.15;gSh=0.;topst(vEdge-.35,x+z,g2(.45,.3,.17),1.);gH+=.06*smoothstep(0.,.35,vEdge);return;}
 if(p>10.5&&p<11.5){gC=g2(.80,.76,.66);gMe=1.;gRo=.28;gWv=0.;gCr=0.;gSh=0.;return;}
 if(p>11.5&&p<12.5){gC=k>4.5?g2(.09,.13,.36):g2(.07,.07,.085);float a=(k>4.5&&ax<30.)?atan(x,z+5.)*15.:atan(z+11.,y-(161.6-ax*.58))*5.;float q=sin(a*6.2);gC*=.72+.28*smoothstep(-.6,.5,q);gH=.05*q;gRo=.95;gCr=.1;gSh=.3;return;}
 if(k<1.5){
  if(p>7.5&&p<8.5){float q=fract((y+x*.9)*.16);gC=mix(g2(.36,.045,.08),g2(.13,.03,.05),aa(q-.55));gC=mix(gC,g2(.78,.66,.42),aa(q-.52)*aa(.56-q)+aa(q-.96));gRo=.42;gWv=.45;gCr=.12;gSh=.55;return;}
  if(p>6.5&&p<7.5){gC=g2(.93,.93,.915);gRo=.72;gWv=.35;gCr=.35;gSh=.1;topst(vEdge-.5,x+y,g2(.80,.80,.79),1.);if(fr>.5&&ax<3.&&y<147.)seam(x-1.5,.5);return;}
  gC=mix(g2(.27,.27,.285),g2(.35,.35,.365),t.b);float s=p>.5&&p<1.5?atan(z+11.,y-(161.6-ax*.58))*6.:x;float ps=abs(fract(s*.42)-.5);gC=mix(gC,g2(.42,.45,.52),.30*ln(ps/.42,.03)*step(p,2.5));gRo=.95;gCr=.32;gSh=.5;
  if(p<.5){if(fr>.5){if(y<112.5)lay(-(x-1.9));if(ax>5.&&ax<13.)seam(ax-10.2+(y-112.)*(y>112.?-.02:.05),.6*step(y,128.)*step(100.5,y));}else{seam(x,.8);if(y<92.)lay(x+.2);}seam(z+8.5,.7*step(ax*1.,40.)*step(y,130.));topst(vEdge-.45,x+y,gC*.6,.35);}
  else if(p<1.5){seam(ax-17.6,.0);}
  else if(p>5.5)topst(vEdge-.4,x+y,gC*.6,.35);
  else{seam(z+5.8,.6);if(y<27.)gC*=.97;}
  return;}
 if(k<2.5){float el=smoothstep(99.8,100.4,y);float s=p>13.5?0.:ax-12.2;vec3 b=g2(.055,.19,.46),w=g2(.93,.93,.9),yl=g2(.96,.72,.07);gC=mix(b,yl,aa(s));gC=mix(gC,w,ln(s,.35));if(p<13.5){seam(s-.42,.6);seam(s+.42,.6);}
  gRo=.55;gWv=.4;gCr=.9;gSh=.35;gC*=.9+.2*t.b;if(p<13.5){topst(y-70.6,x+z,w*.8,1.);seam(x,step(y,99.)*.8);float a=atan(x,z+6.)*15.;gH+=el*.10*sin(a*5.);lay(99.6-y);seam(y-101.6,el*.5);}else{gC=w;gRo=.8;}return;}
 if(k<3.5){float a=p>2.5&&p<3.5?atan(x,z+3.2)*17.:x;vec2 q=vec2(a,y)/4.6;q.x+=.5*mod(floor(q.y),2.);q=fract(q)-.5;float d=aa(.23-length(q));gC=mix(g2(.66,.055,.09),g2(.95,.93,.88),d);gC*=.92+.16*t.b;gRo=.8;gCr=.45;gWv=.6;gSh=.3;
  if(p<.5){seam(z+6.,.6);if(fr>.5)seam(ax-9.,.6*step(y,132.));else seam(x,1.);topst(vEdge-.45,x+y,gC*.75,.8);}if(p>2.5&&p<3.5)topst(y-58.5,a,gC*.75,1.);return;}
 if(k<4.5){vec3 teal=g2(.05,.50,.53),mag=g2(.80,.075,.38),pur=g2(.20,.10,.42),bl=g2(.05,.05,.06);gRo=.5;gWv=.3;gCr=1.;gSh=.35;
  if(p>1.5&&p<2.5){gC=bl*1.3;gRo=.8;gCr=.6;seam(z+5.8,1.);seam(y-52.,.5);seam(y-39.,.5);}
  else if(p>.5&&p<1.5){gC=mix(mix(pur,mag,aa(ax-30.)),teal,aa(ax-42.));seam(ax-30.,1.);seam(ax-42.,1.);float q=abs(fract(ax/5.2)-.5)*5.2;gH-=.0*q;seam(q-.0,.7);}
  else{gC=mix(mix(pur,mag,aa(y-119.)),teal,aa(y-133.));if(p<.5){seam(y-119.,1.);seam(y-133.,1.);float q=abs(fract((y-119.)/5.2)-.5)*5.2;seam(q,.7);}}
  gC*=.9+.2*t.b;if(p>5.5)topst(vEdge-.4,x+y,gC*.6,1.);
  if((p<.5||p>4.5&&p<5.5)&&fr>.5&&ax<1.6){gC=mix(gC,bl,aa(.85-ax));float zt=step(ax,.42);gC=mix(gC,g2(.55,.55,.57),zt*aa(abs(fract(y*2.2+step(0.,x)*.5)-.5)-.2));gMe=zt*.8;gH+=.05*zt;seam(ax-.95,.7);}
  return;}
 if(k<5.5){vec3 nv=g2(.055,.085,.27),teal=g2(.055,.56,.51),pk=g2(.86,.19,.46),pu=g2(.25,.10,.46);gRo=.40;gWv=.18;gCr=1.15;gSh=.55;
  if(p>1.5&&p<2.5){gC=nv;float s=z+5.8;float on=step(8.8,ax)*step(y,95.);gC=mix(gC,teal,on*aa(1.9-abs(s)));gC=mix(gC,pk,on*aa(.5-abs(s-2.4)));seam(abs(s)-1.9,on);seam(s,step(ax,8.8)*step(y,80.));}
  else if(p>.5&&p<1.5){gC=mix(nv,pu,aa(36.-ax));gC=mix(gC,pk,aa(ax-36.)*aa(38.4-ax));seam(ax-36.,1.);seam(ax-38.4,1.);}
  else{float b=y+ax*.42;gC=nv;gC=mix(gC,teal,aa(b-129.));gC=mix(gC,pk,aa(b-137.5));gC=mix(gC,pu,aa(b-141.5));if(p<.5){seam(b-129.,1.);seam(b-137.5,1.);seam(b-141.5,1.);if(fr<.5)seam(z+9.,0.);}}
  gC*=.92+.16*t.b;
  if((p<.5||p>4.5&&p<5.5)&&fr>.5&&ax<1.7){gC=mix(gC,nv*.8,aa(1.-ax));float zt=step(ax,.42);gC=mix(gC,g2(.85,.85,.82),zt*aa(abs(fract(y*2.2+step(0.,x)*.5)-.5)-.2));gH+=.05*zt;seam(ax-1.05,1.);}
  return;}
 vec3 st=g2(.74,.49,.2);
 if(k<6.5){if(p>6.5&&p<7.5){gC=g2(.92,.915,.89);gRo=.9;gWv=.4;gCr=.5;gSh=.25;if(y>149.){float q=sin(atan(x,z+9.)*70.);gH+=.03*q;gC*=.94+.06*q;}return;}
  if(p>1.5&&p<2.5||p>13.5){jeans(vR,p,.10);return;}
  denim(vR,p,.42);gC=mix(gC,g2(.55,.64,.74),.35*(1.-smoothstep(0.,.5,vEdge)));
  if(p<.5){if(fr>.5){float yo=y-137.5;seam(yo,1.);topst(yo+.4,x,st,1.);topst(yo+.8,x,st,1.);for(int i=0;i<2;i++){float d=ax-(i<1?10.2:14.2)+(137.-y)*(i<1?.10:.16);float on=step(y,137.);seam(d,on);topst(d-.4,y,st,on);topst(d+.4,y,st,on);}}
   else{seam(y-139.,1.);topst(y-138.5,x,st,1.);float d=ax-7.+(139.-y)*.08;seam(d,step(y,139.));topst(d-.4,y,st,step(y,139.));}seam(z+7.,step(y,132.));topst(vEdge-.4,x+y,st,1.);topst(vEdge-1.1,x+y,st,.8);}
  else if(p<1.5){float s=z+12.5;seam(s,1.);topst(s-.4,ax,st,1.);}
  else{float bd=ax-(5.2+.035*(y-95.));if(fr>.5&&bd<2.7&&y>97.&&y<147.&&bd>-.1){topst(bd-.4,y,st,1.);topst(bd-2.15,y,st,1.);}else{topst(vEdge-.35,x+y,st,1.);topst(vEdge-.85,x+y,st,step(1.,vEdge+.5)*.8);}}
  return;}
 if(p>1.5&&p<2.5||p>13.5){jeans(vR,p,.0);return;}
 gC=g2(.52,.65,.83);gC*=.93+.12*t.b;gRo=.78;gWv=.45;gCr=.75;gSh=.15;vec3 s2=gC*.72;
 if(p<.5){if(fr>.5){topst(vEdge-.5,y+x,s2,.8);}else{seam(y-146.,.8);topst(y-145.6,x,s2,.8);float d=ax-1.6;gC*=1.-.18*(1.-smoothstep(0.,1.2,abs(d)))*step(y,146.);seam(d,step(y,146.)*.7);}seam(z+7.,.7*step(y,132.));}
 else if(p<1.5){seam(z+12.5,.7);}
 else{topst(vEdge-.45,x+y,s2,1.);}
}
// height of threads and creases at a place on the cloth; the picture is laid on from the side that faces the most
float wv(vec2 u){return texture2D(uTx,u).r;}
float hgt(vec2 u,float a){return a*.02*gWv*texture2D(uTx,u*.16).r+.20*gCr*texture2D(uTx,u*.030).g+.05*gCr*texture2D(uTx,u.yx*.085+.37).g;}
`;
function cl70Mat(kind){if(CL70.mats[kind])return CL70.mats[kind];const m=new THREE.MeshStandardMaterial({roughness:0.85,metalness:0,side:THREE.DoubleSide,name:'Cloth70_'+kind});
  m.onBeforeCompile=sh=>{sh.uniforms.uKind={value:CL70KIND[kind]||1};sh.uniforms.uBoot70=BOOT70;sh.uniforms.uTx={value:cl70Tex()};sh.uniforms.uPat=CL70.uPat;sh.uniforms.uPatOn=CL70.uPatOn;sh.uniforms.uRb=CL70.uRb;sh.uniforms.uFro=CL70.uFro;
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uKind;uniform float uBoot70;attribute vec3 aRest;attribute vec3 aMid;attribute float aPart;attribute float aEdge;attribute float aAo;varying vec3 vR;varying vec3 vM;varying float vPart;varying float vEdge;varying float vAo;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=aRest;vM=aMid;vPart=aPart;if(uBoot70>0.&&uKind<10.&&aPart>1.5&&aPart<2.5)transformed-=objectNormal*(3.4*(1.-smoothstep(uBoot70-1.,uBoot70+13.,aRest.y)));vEdge=aEdge*5.;vAo=aAo;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+CL70_GLSL)
      .replace('#include <color_fragment>','#include <color_fragment>\nif(uKind<10.&&vPart>1.5&&vPart<2.5&&vR.y<uBoot70)discard;if(uKind>5.5&&uKind<6.5&&(vPart>9.5&&vPart<10.5||vPart>13.5&&vPart<14.5)&&(vM.z<-1.||abs(vM.x)>9.5))discard;garment();\nvec3 rn=abs(cross(dFdx(vR),dFdy(vR)));vec2 tu=rn.z>rn.x&&rn.z>rn.y?vR.xy:rn.x>rn.y?vR.zy+31.:vR.xz+57.;if(uKind<10.&&vPart>.5&&vPart<1.5){float al=abs(vR.x)*.867-(vR.y-151.)*.5,ac=(vR.y-151.)*.867+abs(vR.x)*.5;tu=rn.z>max(rn.x,rn.y)?vec2(ac,al):vec2(vR.z,al);}\nif(uKind>19.5&&uPatOn>.5)gC*=pow(texture2D(uPat,tu*.0105).rgb,vec3(2.2))*1.15;\nfloat th=texture2D(uTx,tu*.16).r;diffuseColor.rgb=gC*mix(1.,.72+.5*th,gWv*.75)*mix(1.,vAo,.85);')
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=gRo;').replace('#include <metalnessmap_fragment>','float metalnessFactor=gMe;')
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 R1=cross(sy,normal),R2=cross(normal,sx);float det=dot(sx,R1)*faceDirection;vec2 ux=dFdx(tu),uy=dFdy(tu);
 // where two sides of the picture meet the step is not a fold
 float ok=1.-smoothstep(1.,2.,max(length(ux),length(uy)));float far=1.-smoothstep(.08,.5,max(length(ux),length(uy)));float h0=hgt(tu,far);vec2 dH=(vec2(hgt(tu+ux,far)-h0,hgt(tu+uy,far)-h0)*ok+clamp(vec2(dFdx(gH),dFdy(gH)),-.12,.12))*smoothstep(.15,.5,abs(dot(normalize(cross(sx,sy)),normal)));
 normal=normalize(abs(det)*normal-sign(det)*(dH.x*R1+dH.y*R2)*.01);}`)
      // the soft light rim of wool, cotton and nylon seen edge on
      .replace('#include <opaque_fragment>','{float fz=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.5);outgoingLight+=gSh*fz*(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse*.5+.02*reflectedLight.indirectDiffuse/max(gC,vec3(.02)))*1.4;}\n#include <opaque_fragment>')};
  m.customProgramCacheKey=()=>'cloth70';ENV_MATS.push(m);return CL70.mats[kind]=m}
function cl70Geo(buf){const h=new Uint32Array(buf,0,2),n=h[0],t=h[1];let o=8;const i2=(k)=>{const a=new Int16Array(buf,o,n*3);o+=n*6;const f=new Float32Array(n*3);for(let i=0;i<f.length;i++)f[i]=a[i]/100;return f};
  const g=new THREE.BufferGeometry(),pos=i2(),rest=i2(),mid=i2(),ix=new Uint16Array(buf,o,t*3);o+=t*6;o+=(4-(o-8)%4)%4;const nm=new Int8Array(buf,o,n*3);o+=n*3;const si=new Uint8Array(buf,o,n*4);o+=n*4;const sw=new Uint8Array(buf,o,n*4);o+=n*4;const pa=new Uint8Array(buf,o,n);o+=n;const ed=new Uint8Array(buf,o,n);o+=n;const ao=new Uint8Array(buf,o,n);
  const A=(k,a,s,nz)=>g.setAttribute(k,new THREE.BufferAttribute(a,s,nz));A('position',pos,3);const nf=new Float32Array(n*3);for(let i=0;i<nf.length;i++)nf[i]=nm[i]/127;A('normal',nf,3);A('aRest',rest,3);A('aMid',mid,3);A('aPart',Float32Array.from(pa),1);A('aEdge',Float32Array.from(ed,v=>v/255),1);A('aAo',Float32Array.from(ao,v=>v/255),1);
  A('skinIndex',Uint16Array.from(si),4);A('skinWeight',Float32Array.from(sw,v=>v/255),4);g.setIndex(new THREE.BufferAttribute(ix.slice(),1));return g}
// fatter and thinner: the cloth moves with the body inside it, and hangs straight down from the belly
function cl70Morph(m,kind){const hang=kind==='robe';const g=m.geometry,P=g.attributes.position,M=g.attributes.aMid,T=g.attributes.aPart,N=g.attributes.normal,n=P.count;g.morphAttributes.position=[];g.morphAttributes.normal=[];g.morphTargetsRelative=true;
  const shape=f=>{const d=new Float32Array(n*3),dn=new Float32Array(n*3);const fn=(x,y,z,p)=>f>2?((hang||p===3)&&y<99?lz70Muscle(x*0.92,99,z).map((v,i)=>i===1?0:v):kind==='ski'&&y<66?lz70Muscle(x,y,z).map(v=>v*sstep(42,66,y)):lz70Muscle(x,y,z)):f>1?lz70Gaunt(x,y,z,1):f?lz70Thin(x,y,z):(!hang&&(p>1.5&&p<2.5||p>13.5)?lz70Fat:lz70Drape)(x,y,z);
    for(let i=0;i<n;i++){const x=M.getX(i),y=M.getY(i),z=M.getZ(i),p=T.getX(i),q=fn(x,y,z,p);d.set(q,3*i);
      // turn the normal the way the shape turns, so folds keep their shading
      const a=N.getX(i),b=N.getY(i),c=N.getZ(i),e=0.8;const ux=Math.abs(b)<0.9?-c:1,uy=0,uz=Math.abs(b)<0.9?a:0,l=Math.hypot(ux,uz)||1;const t=[ux/l,uy,uz/l],s=[b*t[2]-c*t[1],c*t[0]-a*t[2],a*t[1]-b*t[0]];
      const k=(v)=>{const w=fn(x+v[0]*e,y+v[1]*e,z+v[2]*e,p);return [v[0]+(w[0]-q[0])/e,v[1]+(w[1]-q[1])/e,v[2]+(w[2]-q[2])/e]};const A=k(t),B=k(s);let nx=A[1]*B[2]-A[2]*B[1],ny=A[2]*B[0]-A[0]*B[2],nz=A[0]*B[1]-A[1]*B[0];const sg=nx*a+ny*b+nz*c<0?-1:1,L=Math.hypot(nx,ny,nz)||1;dn[3*i]=sg*nx/L-a;dn[3*i+1]=sg*ny/L-b;dn[3*i+2]=sg*nz/L-c}
    g.morphAttributes.position.push(new THREE.BufferAttribute(d,3));g.morphAttributes.normal.push(new THREE.BufferAttribute(dn,3))};
  lz70Shapes([m],shape)}
function cl70Load(k){if(CL70.tried[k])return;CL70.tried[k]=1;fetch('cloth70/'+k+'.bin').then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.arrayBuffer()}).then(b=>{CL70.bin[k]=b;const old=GAR.cache[k];delete GAR.cache[k];if(old&&old.parent)old.parent.remove(old);if(GAR.shoes&&GAR.shoes[k]&&!GAR.shoes[k].userData.feet55.length)delete GAR.shoes[k];if(k==='bootleg'&&GAR.shoes)delete GAR.shoes.boots;if(S.look.outfit===k||S.look.shoes===k||k==='bootleg'&&S.look.shoes==='boots')applyLook()}).catch(e=>{CL70.tried[k]=2;delete GAR.cache[k];if(GAR.shoes)delete GAR.shoes[k];console.warn('cloth70',k,e);if(S.look.outfit===k)applyLook()})}
{const _bo=buildOutfit;buildOutfit=function(k){const s=garSrc();if(!CL70KIND[k]||!s.body)return _bo(k);if(!CL70.bin[k]){cl70Load(k);return CL70.tried[k]>1?_bo(k):new THREE.Group()}
  const g=new THREE.Group(),m=new THREE.SkinnedMesh(cl70Geo(CL70.bin[k]),cl70Mat(k));m.bind(s.body.skeleton,s.body.bindMatrix);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.userData.outfit=k;cl70Morph(m,k);g.add(m);return g}}
// ---- shoes, modelled in centimetres round a last; one mesh for both feet, turned round for the other foot ----
{const _bs=buildShoes;buildShoes=function(k){if(k==='slippers'||!CL70KIND[k])return _bs(k);if(k==='boots')cl70Load('bootleg');if(!CL70.bin[k]||k==='boots'&&!CL70.bin.bootleg){cl70Load(k);return CL70.tried[k]>1||k==='boots'&&CL70.tried.bootleg>1?_bs(k):(()=>{const g=new THREE.Group();g.userData.feet55=[];return g})()}
  const fit=shoeFit55(),leg=garSrc().leg;if(!fit||!leg)return _bs(k);const g=cl70Geo(CL70.bin[k]),gl=k==='boots'?cl70Geo(CL70.bin.bootleg):null,holder=new THREE.Group();holder.userData.feet55=[];const P=leg.geometry.attributes.position,v=new THREE.Vector3();
  for(const F of fit){const right=/_R_/.test(F.bone.name),inv=leg.skeleton.boneInverses[leg.skeleton.bones.indexOf(F.bone)];let f0=1e9,f1=-1e9,s0=1e9,s1=-1e9,x0=0;
    for(let i=0;i<P.count;i++){if(P.getY(i)>19.5||(P.getX(i)<0)!==(F.bx70??(F.bx70=v.setFromMatrixPosition(new THREE.Matrix4().copy(inv).invert()).x<0)))continue;v.fromBufferAttribute(P,i).applyMatrix4(leg.bindMatrix).applyMatrix4(inv);const a=v.dot(F.fw),b=v.dot(F.sd);f0=Math.min(f0,a);f1=Math.max(f1,a);s0=Math.min(s0,b);s1=Math.max(s1,b)}
    const m=new THREE.Mesh(g,cl70Mat(k));m.castShadow=m.receiveShadow=true;m.frustumCulled=false;const w=new THREE.Group(),out=(F.bx70?-1:1)*(F.sd.x<0?-1:1);w.matrixAutoUpdate=false;
    const B=new THREE.Matrix4().makeBasis(F.fw,F.up,F.sd.clone().multiplyScalar(out));B.setPosition(F.fw.clone().multiplyScalar((f0+f1)/2-14.6).addScaledVector(F.up,F.ext.u0-0.1).addScaledVector(F.sd,(s0+s1)/2));w.matrix.copy(B);w.add(m);F.bone.add(w);holder.userData.feet55.push(w);
    // the boot leg goes with the shin, so the boot bends at the ankle
    if(k==='boots'){const J=karl.userData.archie&&karl.userData.archie.j70,sd=J&&J.side.find(q=>q.foot&&q.foot.b===F.bone),q0=sd?sd.foot.q0:F.bone.quaternion,m2=new THREE.Mesh(gl,cl70Mat(k)),w2=new THREE.Group();m2.castShadow=m2.receiveShadow=true;m2.frustumCulled=false;w2.matrixAutoUpdate=false;w2.matrix.compose(F.bone.position,q0,F.bone.scale).multiply(B);w2.add(m2);F.bone.parent.add(w2);holder.userData.feet55.push(w2)}}
  return holder}}
// ---- the dressing gown takes its colour or pattern from the one he wears ----
const CL70ROBE={blue:'#4a6088',red:'#7d2331',green:'#2f5c3e',brown:'#a77d54',black:'#2b2b31',pink:'#d9918a',gold:'#c99b3a'};
function cl70Pat(k){if(CL70.pat[k])return CL70.pat[k];const N=512,d=new Uint8Array(N*N*4),r=mulberry32(4242),R={spots:[],flowers:[]};const wrap=(L,p)=>{for(const a of [-1,0,1])for(const b of [-1,0,1])if(p[0]+a>-0.06&&p[0]+a<1.06&&p[1]+b>-0.06&&p[1]+b<1.06)L.push([p[0]+a,p[1]+b,...p.slice(2)])};
  for(let i=0;i<620;i++)wrap(R.spots,[r(),r(),0.010+r()*0.010]);const fc=[[0.95,0.3,0.45],[0.98,0.95,0.92],[0.95,0.55,0.15],[0.85,0.2,0.25]];for(let i=0;i<120;i++)wrap(R.flowers,[r(),r(),0.03+r()*0.025,fc[i%4]]);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const c=robePattern(k,(x+0.5)/N,(y+0.5)/N,R),i=4*(y*N+x);d[i]=c[0]*255;d[i+1]=c[1]*255;d[i+2]=c[2]*255;d[i+3]=255}
  const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=ANISO;t.needsUpdate=true;return CL70.pat[k]=t}
// new clothes are downloaded the first time he puts them on; until they are here he keeps what he has on
{const _a0=applyOutfit;const has=k=>CL70.bin[k]||CL70.tried[k]>1;const _ao=function(){const L=S.look,w=L.outfit||'robe',q=L.shoes||'slippers';let o=w,h=q;
    if(!has(w)){cl70Load(w);o=CL70.on&&CL70.on!==w&&has(CL70.on)?CL70.on:'robe'}if(q!=='slippers'&&!(has(q)&&(q!=='boots'||has('bootleg')))){cl70Load(q);if(q==='boots')cl70Load('bootleg');h=CL70.sh&&CL70.sh!==q?CL70.sh:'slippers'}
    CL70.on=o;CL70.sh=h;L.outfit=o;L.shoes=h;try{_a0()}finally{L.outfit=w;L.shoes=q}};
applyOutfit=function(){
  // Jonas (31 Dec): he starts in a white, slightly dirty frotte gown. A saved game where he still wears the old blue one from the start gets it once; the blue one stays in his wardrobe.
  {const L=S.look;if(!L.fro70){L.fro70=1;S.owned.add('robe:frotte');if((L.robe||'blue')==='blue')L.robe='frotte'}}
  _ao();const s=garSrc();if(!s.body)return;const o=CL70.on,k=S.look.robe||'blue',h=karl.userData.hair;
  if(o==='robe'){if(!GAR.cache.robe){const g=buildOutfit('robe');if(g&&g.children.length){GAR.cache.robe=g;s.body.parent.add(g)}}
    if(GAR.cache.robe){GAR.cache.robe.visible=true;if(h&&h.robe)for(const m of h.robe)m.visible=false;tuck44(karl,false)}
    const P=ROBE29[k]&&ROBE29[k].p;CL70.uPatOn.value=P?1:0;if(P){CL70.uPat.value=cl70Pat(k);CL70.uRb.value.setRGB(1,1,1)}else CL70.uRb.value.set(CL70ROBE[k]||ROBE29[k]&&ROBE29[k].c||CL70ROBE.blue);CL70.uFro.value.set(/^(frotte|white|stripes)$/.test(k)?1:0,k==='frotte'?1:0)}
  if(LZ70.body)LZ70.body.uBod70.value=!GAR.cache[o]||!GAR.cache[o].children.length?0:o==='robe'?2:o==='disco'?1:o==='dress'?3:o==='swim'?2.8:1.45}}
// ===== Jonas (31 Dec): the clothes dangle in the wind and when he moves =====
// Skirts (dressing gown, dress, the lower part of the suit jacket) are a net of points that hangs from the waist: it has weight, cannot be
// stretched, is blown by the air and lies on his legs. The picture of the net goes to the graphics card, which bends the sewn cloth after it.
// Sleeves, trouser legs, backs and belt ends billow and ripple on the side away from the wind; each limb feels the air of its own movement.
const SW70={N:32,R:12,on:null,tex:null,uAir:{value:Array.from({length:7},()=>new THREE.Vector4())},uTex:{value:null},force:null,err:0,Z:null,t:0};
// where the net begins, where it ends, how much the air takes hold of it, the strongest push of the air, how much its folds can open at the hem
const SW70NET={robe:[99,51,0.6,6.5,0.35],dress:[97,46.3,0.8,8,0.7],suit:[119,81,0.6,6,0.12]};
// how far (cm) sleeves, trouser legs and the back can billow
const SW70AMP={robe:[3.6,0,1.4],suit:[1.3,2.6,0.8],dress:[0,0,0],denim:[1.0,1.7,0.8],disco:[2.4,1.7,1.9],swim:[0,2.4,0],shell:[2.4,3.0,2.2],ski:[1.5,1.5,1.0]};
SW70.tex=new THREE.DataTexture(new Float32Array(SW70.N*SW70.R*2*4),SW70.N,SW70.R*2,THREE.RGBAFormat,THREE.FloatType);SW70.tex.minFilter=SW70.tex.magFilter=THREE.NearestFilter;SW70.tex.needsUpdate=true;SW70.uTex.value=SW70.tex;
const SW70_GLSL=`
attribute vec4 aDy;uniform highp sampler2D uNet70;uniform vec4 uAir70[7];
void net70(float u,float v,float o,out vec3 P,out vec3 U,out vec3 V){// smooth surface through the net
  float iu=floor(u),iv=floor(v),fu=u-iu,fv=v-iv;vec3 bu=vec3(.5*(.5-(fu-.5))*(.5-(fu-.5)),.75-(fu-.5)*(fu-.5),.5*(.5+(fu-.5))*(.5+(fu-.5))),bv=vec3(.5*(1.-fv)*(1.-fv),.75-(fv-.5)*(fv-.5),.5*fv*fv);
  vec3 du=vec3(fu-1.,1.-2.*fu,fu),dv=vec3(fv-1.,1.-2.*fv,fv);P=U=V=vec3(0.);
  for(int j=0;j<3;j++)for(int i=0;i<3;i++){int x=int(mod(iu+float(i)-1.,NET_N)),y=int(clamp(iv+float(j)-1.,0.,NET_R-1.)+o);vec3 q=texelFetch(uNet70,ivec2(x,y),0).xyz;P+=q*bu[i]*bv[j];U+=q*du[i]*bv[j];V+=q*bu[i]*dv[j];}}
vec3 air70(vec3 r,vec3 n,float z,float a){vec4 A=z<.5?uAir70[0]:z<2.5?uAir70[int(z+.5)]:mix(uAir70[int(z+2.5)],uAir70[int(z+.5)],smoothstep(82.,48.,r.y));
  float s=length(A.xyz);if(s<.004)return vec3(0.);float t=A.w,l=z>.5&&z<2.5?abs(r.x):-r.y;
  // folds run along the limb away from the body, with smaller ones on top
  float w=.55*sin(l*.30-t*1.0+r.z*.12)+.30*sin(l*.62-t*1.9+(r.x+r.z)*.25)+.25*sin(t*2.7+r.z*.42-l*.2);
  float d=dot(A.xyz,n),lee=.5*(d+sqrt(d*d+.02*s));vec3 side=A.xyz-n*d;
  return a*(n*(lee*(1.+.55*w)+s*.20*max(w,0.))+side*(.30+.25*w));}
void sway70(vec3 r,mat3 B,inout vec3 n,out vec3 D){D=vec3(0.);
  if(aDy.y>0.){vec3 P0,U0,V0,P1,U1,V1;net70(aDy.x,aDy.y,0.,P0,U0,V0);net70(aDy.x,aDy.y,NET_R,P1,U1,V1);D=P1;U1+=U0;V1+=V0;
    vec3 a1=normalize(U0),a3=normalize(cross(U0,V0)),a2=cross(a3,a1),b1=normalize(U1),b3=normalize(cross(U1,V1)),b2=cross(b3,b1);vec3 m=b1*dot(n,a1)+b2*dot(n,a2)+b3*dot(n,a3);n=normalize(mix(n,m,smoothstep(.2,1.,aDy.y)));}
  float a=aDy.w-1.;if(a>.01){vec3 rn=normalize(normal),t1=normalize(abs(rn.y)<.9?vec3(-rn.z,0.,rn.x):vec3(1.,0.,0.)),t2=cross(rn,t1);
    // outwards from the middle of the limb, the same for both sides of the cloth
    vec3 o;if(aDy.z<.5)o=vec3(r.x,0.,r.z+7.);else if(aDy.z<2.5){vec3 c=abs(r.x)<42.1?mix(vec3(17.5,151.5,-11.),vec3(42.1,137.4,-11.3),(abs(r.x)-17.5)/24.6):mix(vec3(42.1,137.4,-11.3),vec3(60.6,126.7,-11.2),(abs(r.x)-42.1)/18.5);o=r-vec3(c.x*sign(r.x),c.y,c.z);o.x=0.;}else o=vec3(r.x-(aDy.z<3.5?8.7:-8.7),0.,r.z+6.8);
    vec3 m=normalize(B*(o+vec3(0.,1e-4,0.))),d=air70(r,m,aDy.z,a),d1=air70(r+t1,m,aDy.z,a)-d,d2=air70(r+t2,m,aDy.z,a)-d;D+=d;n=normalize(n-normalize(B*t1)*dot(d1,n)-normalize(B*t2)*dot(d2,n));}}
`.replace(/NET_N/g,SW70.N.toFixed(1)).replace(/NET_R/g,SW70.R.toFixed(1));
function sw70Uni(sh){sh.uniforms.uNet70=SW70.uTex;sh.uniforms.uAir70=SW70.uAir}
{const _m=cl70Mat;cl70Mat=function(kind){const had=CL70.mats[kind],m=_m(kind);if(had||!renderer.capabilities.isWebGL2)return m;const ob=m.onBeforeCompile;m.onBeforeCompile=(sh,r)=>{ob(sh,r);sw70Uni(sh);
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\n'+SW70_GLSL).replace('#include <skinnormal_vertex>','#include <skinnormal_vertex>\nvec3 sD70=vec3(0.);\n#ifdef USE_SKINNING\nsway70(aMid,mat3(skinMatrix),objectNormal,sD70);\n#endif').replace('#include <skinning_vertex>','#include <skinning_vertex>\ntransformed+=sD70;')};return m}}
// the shadow follows the moving cloth
function sw70Depth(){if(SW70.dm)return SW70.dm;const m=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide});m.onBeforeCompile=sh=>{sw70Uni(sh);sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aMid;\n'+SW70_GLSL).replace('#include <skinning_vertex>',`#include <skinning_vertex>
#ifdef USE_SKINNING
{mat3 B=mat3(bindMatrixInverse)*mat3(skinWeight.x*boneMatX+skinWeight.y*boneMatY+skinWeight.z*boneMatZ+skinWeight.w*boneMatW)*mat3(bindMatrix);vec3 n=normalize(B*normal),D;sway70(aMid,B,n,D);transformed+=D;}
#endif`)};m.customProgramCacheKey=()=>'cloth70depth';return SW70.dm=m}
// give a garment its place on the net and its looseness
function sw70Bind(m,kind){const g=m.geometry,M=g.attributes.aMid,T=g.attributes.aPart,n=M.count,D=new Float32Array(n*4),net=SW70NET[kind],A=SW70AMP[kind];if(!A||!renderer.capabilities.isWebGL2)return;const H=net?(net[0]-net[1])/SW70.R:1;
  for(let i=0;i<n;i++){const p=T.getX(i),O=g.attributes.position,b0=kind==='dress'?1:net&&p!==9&&Math.abs(O.getX(i))<27?sstep(net[1]+34,net[1]+20,O.getY(i)):0,at=f=>M[f](i)+(O[f](i)-M[f](i))*b0,x=at('getX'),y=at('getY'),z=at('getZ'),ax=Math.abs(x);D[4*i+3]=1;
    const leg=p>1.5&&p<2.5||p>13.5||p>9.5&&p<11.5;
    if(net&&ax<27&&y<net[0]&&!(kind==='suit'&&(p===2||p===7||p===8||p===14))){D[4*i]=(Math.atan2(x,z+7)/TAU+0.5)*SW70.N;D[4*i+1]=(net[0]-y)/H+0.0001;
      if(p===14&&kind==='robe'&&z>2&&y<97){D[4*i+3]=1+6.5*sstep(97,72,y)}continue}
    let zo=0,a=0;if(leg&&kind!=='robe'){zo=x>0?3:4;a=A[1]*sstep(92,kind==='swim'?68:50,y)*(kind==='ski'||kind==='shell'?sstep(23,34,y):1)*(p===2||p===15?1:0)}
    else if(ax>22){zo=x>0?1:2;a=A[0]*sstep(22,kind==='robe'?54:46,ax)*(kind==='robe'?1:sstep(61,54,ax))}
    else{a=A[2]*sstep(net?net[0]:104,118,y)*sstep(150,138,y)*sstep(22,15,ax);if(kind==='robe'||kind==='suit')a*=z<-7?1:0.5}
    D[4*i+2]=zo;D[4*i+3]=1+a}
  g.setAttribute('aDy',new THREE.BufferAttribute(D,4));m.customDepthMaterial=sw70Depth();if(!net)return;
  // the points of the net: the cloth round each of them, with the bones it followed before
  const N=SW70.N,R=SW70.R,C=N*R,cell=new Int32Array(n).fill(-1),cnt=new Float32Array(C),W=Array.from({length:C},()=>new Map()),si=g.attributes.skinIndex,sw=g.attributes.skinWeight,W1=Array.from({length:C},()=>new Map());
  for(let i=0;i<n;i++){const v=D[4*i+1];if(!(v>0))continue;const c=((Math.floor(D[4*i])%N)+N)%N+N*Math.min(R-1,Math.floor(v));const p=T.getX(i);if(p<2||p===3){cell[i]=c;cnt[c]++}
    // the cloth itself hangs from the hips; the net does the rest
    const k=sstep(0.6,3,v),q=new Map();for(let a=0;a<4;a++){const b=si.getComponent(i,a),w=sw.getComponent(i,a);if(!w)continue;if(cell[i]>=0)W[c].set(b,(W[c].get(b)||0)+w);q.set(b,(q.get(b)||0)+w*(1-k))}q.set(3,(q.get(3)||0)+k);
    const L=[...q].sort((a,b)=>b[1]-a[1]).slice(0,4),s=L.reduce((a,b)=>a+b[1],0);for(let a=0;a<4;a++){si.setComponent(i,a,L[a]?L[a][0]:0);sw.setComponent(i,a,L[a]?L[a][1]/s:0)}if(cell[i]>=0)for(const [b,w] of L)W1[c].set(b,(W1[c].get(b)||0)+w/s)}
  const src=new Int32Array(C);for(let c=0;c<C;c++)src[c]=(()=>{if(cnt[c])return c;const r=Math.floor(c/N),k=c%N;for(let d=1;d<N;d++)for(const q of [k+d,k-d]){const e=r*N+((q%N)+N)%N;if(cnt[e])return e}return src[Math.max(0,c-N)]})();
  const nz=M=>{let s=0;for(const w of M.values())s+=w;const L=[...M].filter(q=>q[1]>0.02*s);s=L.reduce((a,q)=>a+q[1],0);return L.map(([b,w])=>[b,w/s])};
  m.userData.net70={kind,net,cell,cnt,src,H,W:W.map((_,c)=>nz(W[src[c]])),W1:W1.map((_,c)=>nz(W1[src[c]])),p:null,key:''}}
{const _b=buildOutfit;buildOutfit=function(k){const g=_b(k);try{for(const m of g.children)if(m.isSkinnedMesh&&m.geometry.attributes.aMid&&m.userData.outfit)sw70Bind(m,k)}catch(e){console.error('sway70',e)}return g}}
// the mean shape of the cloth round each point, at his weight just now
function sw70Rest(m){const Q=m.userData.net70,g=m.geometry,I=m.morphTargetInfluences||[],key=I.map(v=>Math.round(v*25)).join();if(Q.p&&Q.key===key)return false;Q.key=key;const P=g.attributes.position,D=g.attributes.aDy,mp=g.morphAttributes.position||[],C=SW70.N*SW70.R,N=SW70.N,p=new Float32Array(C*3);
  for(let i=0;i<Q.cell.length;i++){const c=Q.cell[i];if(c<0)continue;for(let a=0;a<3;a++){let v=P.array[3*i+a];for(let k=0;k<mp.length;k++)if(I[k])v+=mp[k].array[3*i+a]*I[k];p[3*c+a]+=v/Q.cnt[c]}}
  const o=p.slice(),hy=r=>Q.net[0]-(r+0.5)*Q.H;for(let c=0;c<C;c++){const r=Math.floor(c/N),s=Q.src[c];for(let a=0;a<3;a++)o[3*c+a]=p[3*s+a];if(s!==c){const a0=(c%N+0.5)/N*TAU-Math.PI,rad=Math.hypot(p[3*s],p[3*s+2]+7);o[3*c]=Math.sin(a0)*rad;o[3*c+2]=Math.cos(a0)*rad-7}o[3*c+1]=hy(r)}
  // even it out round the body
  for(let it=0;it<2;it++){const s=o.slice();for(let c=0;c<C;c++){const r=c-c%N,a=r+(c+1)%N,b=r+(c%N+N-1)%N;for(const k of [0,2])o[3*c+k]=0.5*s[3*c+k]+0.25*(s[3*a+k]+s[3*b+k])}}
  Q.p=o;return true}
// legs: hip, knee, ankle in the resting body and their thickness (cm)
const SW70LEG=[[17,14,6],[32,30,22]],SW70RAD=[9.6,6.9,5.2];
function sw70Air(out){const w=WX50.wind,t=TREE_UNI.uTime.value,g=(0.5+0.5*Math.sin(P.x*0.21+P.y*0.13-t*1.15))*(0.55+0.45*Math.sin(t*0.43));const shut=P.veh&&(P.veh.type==='car'||P.veh.type==='heli')||P.mode==='swim'||P.mode==='inside';SW70.shut=shut;if(shut)return out.set(0,0,0);const s=0.4+g*(1.4+8*w)+3*w;out.set(0.86*s,0,0.5*s);if(SW70.force)out.copy(SW70.force);return out}
const SW70V={w:new THREE.Vector3(),a:new THREE.Vector3(),b:new THREE.Vector3(),m:new THREE.Matrix4(),i:new THREE.Matrix4(),B:[],o:new THREE.Vector3()};
function sw70Zones(dt,sk){const V=SW70V,Z=SW70.Z||(SW70.Z=[36,53,82,14,30,17,32].map(b=>({b,p:new THREE.Vector3(),x:new THREE.Vector3(),v:new THREE.Vector3(),t:0,on:false})));const h=Math.min(dt,0.05);V.i.copy(SW70.body.matrixWorld).invert();
  Z.forEach((z,k)=>{V.a.setFromMatrixPosition(sk.bones[z.b].matrixWorld);if(k&&k<3){V.b.setFromMatrixPosition(sk.bones[k===1?56:84].matrixWorld);V.a.lerp(V.b,0.6)}else if(k>2&&k<5){V.b.setFromMatrixPosition(sk.bones[k===3?6:22].matrixWorld);V.a.lerp(V.b,0.6)}
    if(!z.on||V.a.distanceTo(z.p)>4){z.p.copy(V.a);z.x.set(0,0,0);z.v.set(0,0,0);z.on=true}
    V.b.copy(z.p).sub(V.a).multiplyScalar(SW70.shut?0:1/dt).add(V.w);z.p.copy(V.a);const l=V.b.length();V.b.multiplyScalar(1.25/(l+5));
    for(let i=0;i<2;i++){const d=h/2;z.v.addScaledVector(V.b,150*d).addScaledVector(z.x,-150*d).multiplyScalar(Math.exp(-8*d));z.x.addScaledVector(z.v,d)}z.x.clampLength(0,1.15);
    z.t=(z.t+dt*(1.5+Math.min(16,l*1.7)))%6283.1853;const s=z.x.length();V.b.copy(z.x);if(s>1e-5)V.b.transformDirection(V.i).multiplyScalar(s);const u=SW70.uAir.value[k];u.set(V.b.x,V.b.y,V.b.z,z.t)})}
function sw70Net(dt,m,sk){const V=SW70V,Q=m.userData.net70,N=SW70.N,R=SW70.R,C=N*R;const fresh=sw70Rest(m);let S=Q.S;if(!S)S=Q.S={x:new Float32Array(C*3),q:new Float32Array(C*3),v:new Float32Array(C*3),H:new Float32Array(C*3),T:new Float32Array(C*3),H0:new Float32Array(C*3),O:new THREE.Vector3(),vO:new THREE.Vector3(),aO:new THREE.Vector3(),f:new Float32Array(C*3),L:null,on:false};
  const mw=m.matrixWorld,sc=Math.hypot(mw.elements[0],mw.elements[1],mw.elements[2]);
  const mats={};const bm=b=>mats[b]||(mats[b]=new THREE.Matrix4().multiplyMatrices(sk.bones[b].matrixWorld,sk.boneInverses[b]).multiply(m.bindMatrix).elements);
  const E=bm(3),p=Q.p;const ox=E[4]*100+E[8]*-6+E[12],oy=E[5]*100+E[9]*-6+E[13],oz=E[6]*100+E[10]*-6+E[14];V.o.set(ox,oy,oz);
  const skin=(W,out)=>{for(let c=0;c<C;c++){const x=p[3*c],y=p[3*c+1],z=p[3*c+2];let a=0,b=0,d=0;for(const [k,w] of W[c]){const e=bm(k);a+=w*(e[0]*x+e[4]*y+e[8]*z+e[12]);b+=w*(e[1]*x+e[5]*y+e[9]*z+e[13]);d+=w*(e[2]*x+e[6]*y+e[10]*z+e[14])}out[3*c]=a-ox;out[3*c+1]=b-oy;out[3*c+2]=d-oz}};
  if(!S.B)S.B=new Float32Array(C*3);skin(Q.W1,S.B);skin(Q.W,S.T);
  // joints of the legs, seen from the hips
  const J=SW70LEG.map(L=>L.map(b=>{const e=sk.bones[b].matrixWorld.elements;return [e[12]-ox,e[13]-oy,e[14]-oz]}));const I=m.userData.mi70?LZ70.v:0,rk=sc*(1+0.16*Math.max(0,I)-0.10*Math.max(0,Math.min(1,-I))+0.08*(LZ70.m||0));
  if(fresh||!S.L){const L=[],d=(a,b)=>Math.hypot(p[3*a]-p[3*b],p[3*a+1]-p[3*b+1],p[3*a+2]-p[3*b+2])*sc;for(let r=0;r<R;r++)for(let k=0;k<N;k++){const c=r*N+k,e=r*N+(k+1)%N;const wd=1+Q.net[4]*Math.min(1,r/(R-1));if(r>1)L.push(c,e,d(c,e),0.12,0.12,c,e,d(c,e)*wd,0.6,0);if(r<R-1&&r>0){const b=c+N;L.push(c,b,d(c,b),1,0.8);L.push(c,(r+1)*N+(k+1)%N,d(c,(r+1)*N+(k+1)%N)*Math.sqrt(wd),0.25,0);L.push(c,(r+1)*N+(k+N-1)%N,d(c,(r+1)*N+(k+N-1)%N)*Math.sqrt(wd),0.25,0)}if(r<R-2&&r>0)L.push(c,c+2*N,d(c,c+2*N),0.3,0.22);if(r>1){const j=r*N+(k+2)%N,l=d(c,j);if(Q.kind==='robe')L.push(c,j,l*wd,0.2,0,c,j,l,0,0.08);/* the gown hangs straight down when he stands still; only wind and legs open it */else L.push(c,j,l*wd,0.2,0.08/wd)}}S.L=Float32Array.from(L);
    // no leg may push harder than the cloth lies when he stands still
    S.cl=new Float32Array(C*4);const cap=(x,y,z,A,B)=>{const ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],t=clamp(((x-A[0])*ux+(y-A[1])*uy+(z-A[2])*uz)/(ux*ux+uy*uy+uz*uz),0,1);return Math.hypot(x-A[0]-ux*t,y-A[1]-uy*t,z-A[2]-uz*t)};const K=[[9.3,101.4,-5.8],[8.6,62.2,-6.8],[7.8,21.4,-8]];
    for(let c=0;c<C;c++)for(let s=0;s<2;s++)for(let j=0;j<2;j++){const f=q=>[q[0]*(s?-1:1),q[1],q[2]];S.cl[4*c+2*s+j]=(cap(p[3*c],p[3*c+1],p[3*c+2],f(K[j]),f(K[j+1]))+(Q.kind==='dress'?1.6:-0.2))*sc}}
  const far=S.O.distanceTo(V.o)>3;if(!S.on||far||S.t!==undefined&&SW70.t-S.t>0.5){S.x.set(S.T);S.q.set(S.T);S.H0.set(S.T);S.vO.set(0,0,0);S.O.copy(V.o);S.on=true;S.still=1}S.t=SW70.t;
  // seen from his hips the cloth feels the opposite of every start, stop and turn
  V.a.copy(V.o).sub(S.O).divideScalar(dt);if(S.still){S.vO.copy(V.a);S.still=0}V.b.copy(V.a).sub(S.vO).divideScalar(Math.max(dt,0.008)).clampLength(0,14);S.aO.lerp(V.b,1-Math.exp(-dt*25));S.vO.copy(V.a);S.O.copy(V.o);
  const wx=V.w.x-(SW70.shut?0:S.vO.x),wy=V.w.y-(SW70.shut?0:S.vO.y),wz=V.w.z-(SW70.shut?0:S.vO.z);
  // sitting: the thighs are lifted, the cloth lies on the lap
  const up=J.map(j=>(j[1][1]-j[0][1])/(Math.hypot(j[1][0]-j[0][0],j[1][1]-j[0][1],j[1][2]-j[0][2])||1)),sit=sstep(-0.62,-0.30,Math.min(up[0],up[1]));
  const J1=S.J&&!far?S.J:J;S.J=J;const co=Q.co||(Q.co=Float32Array.from({length:N*2},(_,i)=>{const a=((i>>1)+0.5)/N*TAU-Math.PI;return i&1?Math.cos(a):Math.sin(a)})),e0=Math.hypot(E[0],E[1],E[2]),out=S.o||(S.o=new Float32Array(N*3));for(let k=0;k<N;k++)for(let i=0;i<3;i++)out[3*k+i]=(E[i]*co[2*k]+E[8+i]*co[2*k+1])/e0;
  const s1=Math.hypot(E[4],E[5],E[6])||1,gx=-E[4]/s1,gy=-E[5]/s1,gz=-E[6]/s1;// the way down in his resting hips
  const fo=Q.kind==='suit'?1:sit,mg=Q.kind==='suit'?1.2*sc:0;// a jacket lies on the seat and the thighs
  const F=S.f,T=S.T,x=S.x,q=S.q,H=S.H;for(let c=0;c<C;c++){const a=3*c;const X=p[a],Y=p[a+1],Z=p[a+2];const hx=E[0]*X+E[4]*Y+E[8]*Z+E[12]-ox,hy=E[1]*X+E[5]*Y+E[9]*Z+E[13]-oy,hz=E[2]*X+E[6]*Y+E[10]*Z+E[14]-oz;if(Q.kind==='suit'){const o=3*(c%N),k=(hx-T[a])*out[o]+(hy-T[a+1])*out[o+1]+(hz-T[a+2])*out[o+2]-0.004;if(k>0){T[a]+=out[o]*k;T[a+1]+=out[o+1]*k;T[a+2]+=out[o+2]*k}}// a leg that swings away does not take the jacket with it in between the legs
    H[a]=hx+(T[a]-hx)*fo;H[a+1]=hy+(T[a+1]-hy)*fo;H[a+2]=hz+(T[a+2]-hz)*fo}
  const t=SW70.t,hold=Q.net[2],cap=Q.net[3];const steps=clamp(Math.ceil(dt/0.0095),1,4),h=Math.min(dt,0.05)/steps,L=S.L;
  // the push of the air on every point, by the way the cloth faces
  for(let r=2;r<R;r++)for(let k=0;k<N;k++){const c=r*N+k,a=3*c,l=3*(r*N+(k+1)%N),n=3*(r*N+(k+N-1)%N),u=3*(c-N),d=3*(r<R-1?c+N:c);const ax=x[l]-x[n],ay=x[l+1]-x[n+1],az=x[l+2]-x[n+2],bx=x[d]-x[u],by=x[d+1]-x[u+1],bz=x[d+2]-x[u+2];let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;const nl=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;nx/=nl;ny/=nl;nz/=nl;
    const gu=1+0.45*Math.sin(t*5.1+r*0.55+k*0.42)+0.35*Math.sin(t*8.7-r*0.9+k*0.95),rx=wx-S.v[a],ry=wy-S.v[a+1],rz=wz-S.v[a+2],sp=Math.sqrt(rx*rx+ry*ry+rz*rz),dn=rx*nx+ry*ny+rz*nz,kk=hold*sp/(1+hold*sp*sp/cap)*gu;
    const fl=Math.min(3.2,0.16*sp*sp)*Math.sin(t*(6+sp*0.5)-r*0.8+k*0.7)*(r/R);F[a]=kk*(nx*dn*0.75+rx*0.35)+nx*fl;F[a+1]=kk*(ny*dn*0.75+ry*0.35)+ny*fl*0.4;F[a+2]=kk*(nz*dn*0.75+rz*0.35)+nz*fl}
  const G=9.8*(1-0.75*sit),calm=Q.kind==='robe'?(1-sit)*(1-sstep(1.2,3.4,V.w.length()))*(1-sstep(0.15,0.8,S.vO.length())):0,pull=42+190*sit+260*calm,damp=Math.exp(-h*(2.4+5*sit));
  for(let s=0;s<steps;s++){const f=(s+1)/steps;for(let c=N*2;c<C;c++){const a=3*c;for(let i=0;i<3;i++){const g=i===0?-gx:i===1?-1-gy:-gz,A=F[a+i]+G*g-(i===0?S.aO.x:i===1?S.aO.y:S.aO.z)*0.45+(H[a+i]-x[a+i])*pull;const v=(x[a+i]-q[a+i])*damp;q[a+i]=x[a+i];x[a+i]+=clamp(v+A*h*h,-0.09,0.09)}}
    for(let c=0;c<N*2;c++)for(let i=0;i<3;i++){const a=3*c+i;x[a]=S.H0[a]+(S.B[a]-S.H0[a])*f;q[a]=x[a]}
    // the folds open evenly round the hem, not all in one place
    for(let r=3;r<R;r++)for(let g=0;g<2;g++)for(let k=0;k<N;k++){const a=3*(r*N+k),l=3*(r*N+(k+1)%N),n=3*(r*N+(k+N-1)%N),lx=x[l]-x[a],ly=x[l+1]-x[a+1],lz=x[l+2]-x[a+2],nx=x[n]-x[a],ny=x[n+1]-x[a+1],nz=x[n+2]-x[a+2],A=Math.sqrt(lx*lx+ly*ly+lz*lz),B=Math.sqrt(nx*nx+ny*ny+nz*nz),e=0.35*(A-B)/(A+B+1e-6);const u=e>0?e:0,w=e<0?-e:0;x[a]+=lx*u+nx*w;x[a+1]+=ly*u+ny*w;x[a+2]+=lz*u+nz*w}
    for(let it=0;it<4;it++){for(let i=0;i<L.length;i+=5){const a=3*L[i],b=3*L[i+1];let dx=x[b]-x[a],dy=x[b+1]-x[a+1],dz=x[b+2]-x[a+2];const d=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-6,o=L[i+2],e=(d-o)/d*(d>o?L[i+3]:L[i+4]),wa=L[i]<2*N?0:1,wb=L[i+1]<2*N?0:1,k=wa+wb;if(!k||e===0)continue;const ka=e*wa/k,kb=e*wb/k;x[a]+=dx*ka;x[a+1]+=dy*ka;x[a+2]+=dz*ka;x[b]-=dx*kb;x[b+1]-=dy*kb;x[b+2]-=dz*kb}
      // round the hips the cloth never sinks in under where his seat and thighs carry it
      for(let c=N*2;c<C;c++){const a=3*c;if(p[a+1]<80)break;const o=3*(c%N),k=(T[a]-x[a])*out[o]+(T[a+1]-x[a+1])*out[o+1]+(T[a+2]-x[a+2])*out[o+2]+mg*Math.min(1,(c-2*N)/(4*N));if(k>0){x[a]+=out[o]*k;x[a+1]+=out[o+1]*k;x[a+2]+=out[o+2]*k;q[a]+=out[o]*k*0.6;q[a+1]+=out[o+1]*k*0.6;q[a+2]+=out[o+2]*k*0.6}}
      // a leg is always inside the skirt: a point it meets is pushed out on its own side, however quick the leg is
      for(let g=0;g<2;g++)for(let j=0;j<2;j++){const l=(q,i)=>J1[g][q][i]+(J[g][q][i]-J1[g][q][i])*f,Ax=l(j,0),Ay=l(j,1),Az=l(j,2),ux=l(j+1,0)-Ax,uy=l(j+1,1)-Ay,uz=l(j+1,2)-Az,uu=ux*ux+uy*uy+uz*uz;
        for(let c=N*2;c<C;c++){const a=3*c,px=x[a]-Ax,py=x[a+1]-Ay,pz=x[a+2]-Az;let w=(px*ux+py*uy+pz*uz)/uu;if(w<-0.1||w>1.25&&j)continue;w=clamp(w,0,1);const ex=px-ux*w,ey=py-uy*w,ez=pz-uz*w,rr=Math.min((SW70RAD[j]+(SW70RAD[j+1]-SW70RAD[j])*w+(Q.kind==='dress'?2.6:1.6))*rk,S.cl[4*c+2*g+j]);if(rr<=0)continue;
          const o=3*(c%N);let ox=out[o],oy=out[o+1],oz=out[o+2];const ou=(ox*ux+oy*uy+oz*uz)/uu;ox-=ux*ou;oy-=uy*ou;oz-=uz*ou;const ol=Math.sqrt(ox*ox+oy*oy+oz*oz);if(ol<0.25)continue;ox/=ol;oy/=ol;oz/=ol;const eo=ex*ox+ey*oy+ez*oz,l2=ex*ex+ey*ey+ez*ez-eo*eo;if(l2>=rr*rr||eo<-0.45)continue;let k=Math.sqrt(rr*rr-l2)-eo;if(k<=0)continue;k*=Math.min(1,(c/N-1.5)/3.5);x[a]+=ox*k;x[a+1]+=oy*k;x[a+2]+=oz*k;const fr=0.6;q[a]+=ox*k*fr;q[a+1]+=oy*k*fr;q[a+2]+=oz*k*fr}}}}
  S.H0.set(S.B);for(let i=0;i<C*3;i++){S.v[i]=(x[i]-q[i])/h;if(!(Math.abs(x[i])<5)){S.on=false;return}}
  const D=SW70.tex.image.data,e=V.i.copy(mw).invert().elements;for(let c=0;c<C;c++){const a=3*c,b=4*c,g=4*(c+C);const X=S.B[a],Y=S.B[a+1],Z=S.B[a+2],dx=x[a]-X,dy=x[a+1]-Y,dz=x[a+2]-Z;D[b]=e[0]*X+e[4]*Y+e[8]*Z;D[b+1]=e[1]*X+e[5]*Y+e[9]*Z;D[b+2]=e[2]*X+e[6]*Y+e[10]*Z;D[g]=e[0]*dx+e[4]*dy+e[8]*dz;D[g+1]=e[1]*dx+e[5]*dy+e[9]*dz;D[g+2]=e[2]*dx+e[6]*dy+e[10]*dz}
  SW70.tex.needsUpdate=true}
function sw70Step(dt){if(!(dt>0)||!GAR.src||!GAR.src.body)return;const s=GAR.src;// never look for his body here: before he is loaded there is none to find
  if(!s.body||!karl.visible&&!window.KSS)return;SW70.body=s.body;SW70.t+=dt;karl.updateMatrixWorld();sw70Air(SW70V.w);sw70Zones(dt,s.body.skeleton);const g=GAR.cache[CL70.on];if(g&&g.visible&&g.children[0]&&g.children[0].userData.net70)sw70Net(dt,g.children[0],s.body.skeleton)}
{const _k=updateKarl;updateKarl=function(dt){_k(dt);try{sw70Step(dt)}catch(e){if(!SW70.err++)console.error('sway70',e)}}}
