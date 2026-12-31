// ===== Version 70: real clothes. The garments are sewn and draped over his body beforehand (tools/sew70/), so folds, collars, lapels, hems,
// pockets and buttons are shapes and not paint. cloth70/*.bin holds one mesh for each outfit, bound to the same bones as his skin. =====
const CL70={bin:{},tried:{},mats:{},tex:null,uPat:{value:null},uPatOn:{value:0},uRb:{value:new THREE.Color(0.05,0.11,0.28)},pat:{}};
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
uniform float uKind;uniform float uBoot70;uniform sampler2D uTx;uniform sampler2D uPat;uniform float uPatOn;uniform vec3 uRb;varying vec3 vR;varying vec3 vM;varying float vPart;varying float vEdge;varying float vAo;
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
void garment(){float x=vR.x,y=vR.y,z=vR.z,ax=abs(x),k=uKind,p=vPart;float fr=step(-7.,z);gH=0.;gRo=.85;gMe=0.;gWv=1.;gCr=.4;gSh=.2;gC=vec3(.5);vec4 t=texture2D(uTx,vec2(x+z,y)*.027);if(k>19.5){// the dressing gown: thick brushed cotton in a herringbone weave, darker cord along the edges
  float s=p>.5&&p<1.5?atan(z+11.,y-(161.6-ax*.58))*7.:x+z*.8,c=floor(s/1.7),q=fract((y*1.0+(mod(c,2.)<.5?1.:-1.)*fract(s/1.7)*1.7)*1.15);float hb=mix(aa(q-.5),.5,smoothstep(.2,.8,fwidth(y+s)*1.15));
  gC=uRb*(.84+.18*t.b)*(1.+(uPatOn>.5?.08:.26)*(hb-.5));gH+=.012*hb;gRo=.96;gWv=.9;gCr=.75;gSh=.75;
  if(p<.5){seam(z+7.5,.7*step(ax,20.));if(fr<.5)seam(x,step(y,100.)*.5);topst(vEdge-1.6,x+y,gC*.6,step(1.,vEdge)*.9);}
  else if(p>5.5&&p<13.5){float e=1.-smoothstep(.32,.40,vEdge);gC=mix(gC,uRb*.42,e);gH+=.09*sqrt(max(0.,1.-pow((vEdge-.18)/.22,2.)));topst(vEdge-.75,x+y,gC*.6,1.);}
  else if(p>13.5){gC*=.55;topst(vEdge-.35,x+y,gC*.6,1.);}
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
  m.onBeforeCompile=sh=>{sh.uniforms.uKind={value:CL70KIND[kind]||1};sh.uniforms.uBoot70=BOOT70;sh.uniforms.uTx={value:cl70Tex()};sh.uniforms.uPat=CL70.uPat;sh.uniforms.uPatOn=CL70.uPatOn;sh.uniforms.uRb=CL70.uRb;
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uKind;uniform float uBoot70;attribute vec3 aRest;attribute vec3 aMid;attribute float aPart;attribute float aEdge;attribute float aAo;varying vec3 vR;varying vec3 vM;varying float vPart;varying float vEdge;varying float vAo;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=aRest;vM=aMid;vPart=aPart;if(uBoot70>0.&&uKind<10.&&aPart>1.5&&aPart<2.5)transformed-=objectNormal*(3.4*(1.-smoothstep(uBoot70-1.,uBoot70+13.,aRest.y)));vEdge=aEdge*5.;vAo=aAo;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+CL70_GLSL)
      .replace('#include <color_fragment>','#include <color_fragment>\nif(uKind<10.&&vPart>1.5&&vPart<2.5&&vR.y<uBoot70)discard;garment();\nvec3 rn=abs(cross(dFdx(vR),dFdy(vR)));vec2 tu=rn.z>rn.x&&rn.z>rn.y?vR.xy:rn.x>rn.y?vR.zy+31.:vR.xz+57.;if(uKind<10.&&vPart>.5&&vPart<1.5){float al=abs(vR.x)*.867-(vR.y-151.)*.5,ac=(vR.y-151.)*.867+abs(vR.x)*.5;tu=rn.z>max(rn.x,rn.y)?vec2(ac,al):vec2(vR.z,al);}\nif(uKind>19.5&&uPatOn>.5)gC*=pow(texture2D(uPat,tu*.0105).rgb,vec3(2.2))*1.15;\nfloat th=texture2D(uTx,tu*.16).r;diffuseColor.rgb=gC*mix(1.,.72+.5*th,gWv*.75)*mix(1.,vAo,.85);')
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
applyOutfit=function(){_ao();const s=garSrc();if(!s.body)return;const o=CL70.on,k=S.look.robe||'blue',h=karl.userData.hair;
  if(o==='robe'){if(!GAR.cache.robe){const g=buildOutfit('robe');if(g&&g.children.length){GAR.cache.robe=g;s.body.parent.add(g)}}
    if(GAR.cache.robe){GAR.cache.robe.visible=true;if(h&&h.robe)for(const m of h.robe)m.visible=false;tuck44(karl,false)}
    const P=ROBE29[k]&&ROBE29[k].p;CL70.uPatOn.value=P?1:0;if(P){CL70.uPat.value=cl70Pat(k);CL70.uRb.value.setRGB(1,1,1)}else CL70.uRb.value.set(CL70ROBE[k]||ROBE29[k]&&ROBE29[k].c||CL70ROBE.blue)}
  if(LZ70.body)LZ70.body.uBod70.value=!GAR.cache[o]||!GAR.cache[o].children.length?0:o==='robe'?2:o==='disco'?1:o==='dress'?3:o==='swim'?2.8:1.45}}
