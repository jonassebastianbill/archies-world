from rd_lazy70 import *
from PIL import Image,ImageFilter
import sys
def raster(m,N):
    P,U,I=m['POSITION'],m['TEXCOORD_0'].copy(),m['I'].reshape(-1,3);U-=np.floor(U.mean(0));out=np.full((N,N,3),np.nan,np.float32)
    for t in I:
        u=U[t]*N-.5;p=P[t];x0,y0=np.floor(u.min(0)-1).astype(int);x1,y1=np.ceil(u.max(0)+1).astype(int);x0=max(x0,0);y0=max(y0,0);x1=min(x1,N-1);y1=min(y1,N-1)
        if x1<x0 or y1<y0 or x1-x0>N/3:continue
        gx,gy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1));a,b,c=u;d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(d)<1e-9:continue
        w0=((b[1]-c[1])*(gx-c[0])+(c[0]-b[0])*(gy-c[1]))/d;w1=((c[1]-a[1])*(gx-c[0])+(a[0]-c[0])*(gy-c[1]))/d;w2=1-w0-w1
        k=(w0>-.02)&(w1>-.02)&(w2>-.02);s=out[y0:y1+1,x0:x1+1];q=w0[...,None]*p[0]+w1[...,None]*p[1]+w2[...,None]*p[2];s[k]=q[k]
    ok0=~np.isnan(out[...,0])
    # grow over the seams
    for _ in range(12):
        e=np.isnan(out[...,0]);
        if not e.any():break
        for ax,sh in ((0,1),(0,-1),(1,1),(1,-1)):
            r=np.roll(out,sh,ax);k=np.isnan(out[...,0])&~np.isnan(r[...,0]);out[k]=r[k]
    return out,~np.isnan(out[...,0]),ok0
rng=np.random.default_rng(7);H=rng.random((64,64,64)).astype(np.float32)
def vn(p,s,o=0):
    q=p/s+o+500;i=np.floor(q).astype(int);f=q-i;f=f*f*(3-2*f);r=0
    for a in (0,1):
        for b in (0,1):
            for c in (0,1):r=r+H[(i[...,0]+a)&63,(i[...,1]+b)&63,(i[...,2]+c)&63]*(f[...,0] if a else 1-f[...,0])*(f[...,1] if b else 1-f[...,1])*(f[...,2] if c else 1-f[...,2])
    return r
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def G(p,c,r):
    q=p.copy();q[...,0]=abs(q[...,0]);d=(q-np.array(c,np.float32))/np.array(r,np.float32);return np.exp(-(d**2).sum(-1))
def tone(p):
    ax=abs(p[...,0]);x,y,z=p[...,0],p[...,1],p[...,2];base=np.array([214,151,113],np.float32);pale=np.array([219,166,131],np.float32);tan=np.array([201,131,92],np.float32)
    face=ss(151,158,y);fore=ss(38,50,ax)*(y>110);t=np.clip(face*.62+fore*.75+.35*G(p,(0,147,0),(6,9,8)),0,1)[...,None]
    col=pale*(1-t)+tan*.45*t+base*.55*t;return col*(1+.05*(vn(p,5.)-.5)+.06*(vn(p,1.7,9)-.5))[...,None]
def mblur(a,ok,r):
    k=blur(np.repeat((ok*255.)[...,None],3,2),r)[...,0]/255;return blur(a*ok[...,None],r).mean(-1)/np.maximum(k,.05)
def blur(a,r):return np.asarray(Image.fromarray(np.clip(a,0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)),np.float32)
def old(n,N):return np.asarray(Image.open(f'/home/user/archies-world/archie_tex/{n}.jpg').convert('RGB').resize((N,N),Image.LANCZOS),np.float32)
def red(col,k,c=(196,96,82)):k=np.clip(k,0,1)[...,None];return col*(1-k)+np.array(c,np.float32)*k
def save(col,h,ok,n,N):
    # the skin colour runs on past the edge of each piece, so that no pale line shows where two pieces meet
    m=ok.copy();col=np.where(m[...,None],col,0).astype(np.float32)
    for _ in range(12):
        c=np.zeros_like(col);w=np.zeros(m.shape,np.float32)
        for d,a in ((1,0),(-1,0),(1,1),(-1,1)):r=np.roll(m,d,a);w+=r;c+=np.roll(col,d,a)*r[...,None]
        g=~m&(w>0);col[g]=c[g]/w[g][:,None];m|=g
    col=np.where(m[...,None],col,np.array([205,155,130]));im=Image.fromarray(np.clip(col,0,255).astype(np.uint8));im=im.resize((1024,1024),Image.LANCZOS) if N==1536 else im;im.save(f'/home/user/archies-world/lazy_tex/{n}.jpg',quality=86 if N==1536 else 88)
    if h is None:return
    h=np.where(ok,h,0)*np.clip((blur(np.repeat((ok*255.)[...,None],3,2),3)[...,0]/255-.55)/.4,0,1);Image.fromarray(np.clip(128+h*110,0,255).astype(np.uint8)).save(f'/home/user/archies-world/lazy_tex/{n}_b.jpg',quality=88)
def normal(h,p,ok,N):
    # height in centimetres to a normal map: slope along the picture's two directions, measured on the skin
    G2=[]
    for a in (1,0):
        dh=(np.roll(h,-1,a)-np.roll(h,1,a))/2;d=np.linalg.norm((np.roll(p,-1,a)-np.roll(p,1,a))/2,axis=-1);good=ok&np.roll(ok,1,a)&np.roll(ok,-1,a)&(d>1e-4)&(d<.25);G2.append(np.where(good,np.clip(dh/np.maximum(d,1e-4),-1.2,1.2),0))
    n=np.stack([-G2[0],-G2[1],np.ones_like(h)],-1);n/=np.linalg.norm(n,axis=-1,keepdims=True)
    Image.fromarray(np.clip(n*127.5+127.5,0,255).astype(np.uint8)).save('/home/user/archies-world/lazy_tex/head_n.jpg',quality=75,subsampling=0)
def seg(u,v,pts,w,fade=True):
    # soft groove along a polyline; w = half width in cm; depth fades at both ends
    best=np.full(u.shape,9.,np.float32);T=np.zeros(u.shape,np.float32);n=len(pts)-1
    for i in range(n):
        (a,b),(c,d)=pts[i],pts[i+1];L=(c-a)**2+(d-b)**2;t=np.clip(((u-a)*(c-a)+(v-b)*(d-b))/L,0,1);q=np.hypot(u-a-t*(c-a),v-b-t*(d-b));k=q<best;best[k]=q[k];T[k]=((i+t)/n)[k]
    f=np.sin(np.pi*np.clip(T*.86+.07,0,1))**.6 if fade else 1;return np.exp(-(best/w)**2)*f
def head():
    N=1536;p,ok,ok0=raster(M['1'],N);p=np.nan_to_num(p);x,y,z=p[...,0],p[...,1],p[...,2];ax=abs(x);col=tone(p);o=old('t0',N)
    det=np.clip(o.mean(-1)/np.maximum(20,mblur(o,ok0,21)),.3,1.12);small=np.clip(o.mean(-1)/np.maximum(20,mblur(o,ok0,8)),.9,1.08)
    small=1+(small-1)*ss(150.5,155,y)
    hole=np.maximum(G(p,(1.,166.8,3.6),(1.3,1.1,2.2)),G(p,(0,164.7,1.),(3,.9,3.5)));ear=np.clip(1.5*G(p,(8.9,169.6,-7),(1.6,3.0,2.6)),0,1)*ss(7.2,8.0,ax)
    col=col*(small*(1-np.clip(hole+ear,0,1))+det*np.clip(hole+ear,0,1))[...,None]
    u=np.arctan2(ax,z+7)*8.6;v=y+.18*(vn(p,1.1,3)-.5)*2
    col=np.where(ok0[...,None],col,tone(p))
    # colour: ruddy nose and cheeks, tired eyes, sunburnt scalp
    col=red(col,.34*G(p,(0,167.2,5),(2.2,2.2,3))+.30*G(p,(4.9,167.3,.6),(2.6,2.2,3))+.25*ear+.12*G(p,(0,181.5,-5),(6,4,7))+.10*G(p,(0,161,2),(3,1.6,3)))
    ridge=1-abs(vn(p,.55,20)*2-1);ridge2=1-abs(vn(p,.3,40)*2-1);veins=ss(.93,.99,ridge)*.6+ss(.93,.99,ridge2)*.4
    col=red(col,.45*veins*np.clip(G(p,(4.8,167.8,.6),(2.,1.8,3))+G(p,(1.3,167.3,4),(1.5,1.6,2.5)),0,1),(170,52,48))
    col=red(col,.34*G(p,(3.1,169.8,1.2),(2.,.85,2.5))+.16*G(p,(3.2,172.9,1),(2.,.9,2.5)),(142,88,88))
    lip=np.clip((o[...,0]/np.maximum(1,o[...,1])-1.42)*4.5,0,1)*(ax<3.3)*(y<166.1)*(y>163)*(z>-2);lip=blur(np.repeat((lip*255)[...,None],3,2),3)[...,0]/255
    col=red(col,.72*lip,(176,104,96))
    # (seam to the chest: plain skin)
    # creases: colour and height
    h=np.zeros((N,N),np.float32)
    F=[]
    F+=[([(.62,174.6),(.72,173.4),(.95,172.4)],.17,1.25),([(1.5,174.3),(1.55,173.5)],.13,.45),([(0,172.2),(.8,172.35)],.13,.6)]
    F+=[([(1.75,167.5),(2.55,166.6),(3.3,165.2),(3.75,163.7)],.24,1.1),([(2.75,164.2),(3.15,163.1),(3.3,161.7)],.19,.9)]
    F+=[([(1.9,169.6),(3.1,168.85),(4.5,169.2),(5.4,170.1)],.17,.8),([(1.8,170.2),(3.,169.6),(4.4,169.9)],.12,.5),([(5.0,166.7),(5.5,165.2),(5.6,163.6)],.14,.4)]
    for a in (28,10,-8,-26,-44):
        r=np.radians(a);F.append(([(6.1,171.5+.5*np.sin(r)),(6.1+1.5*np.cos(r),171.5+2.0*np.sin(r))],.10,.6))
    F+=[([(1.6,173.),(3.2,173.35),(4.9,172.8)],.12,.5),([(0,162.55),(1.6,162.8)],.25,.6)]
    crease=np.zeros((N,N),np.float32)
    front=(z>-9)&(ax<8.5)&~(ear>.3)
    # heights are real centimetres from here on
    fade=.55+.9*(vn(p,.9,51)-.25)
    for pts,w,d in F:g=seg(u,v,pts,w)*d*front*np.clip(fade,.3,1.2);crease+=.45*g;h-=g*.045
    line=lambda a,i,sc,o:vn(np.stack([a,np.full_like(a,i*7.31),np.zeros_like(a)],-1),sc,o)
    s=np.arctan2(x,z+7)*8.6;S=abs(s)
    # forehead: soft furrows that arch over each brow, dip in the middle, break off and start again, each with a rounded roll of skin beside it
    arch=.42*np.exp(-((S-3.1)/1.7)**2)-.22*np.exp(-(s/1.1)**2)-.10*np.maximum(S-4.2,0)**2
    yw=y+.26*(vn(p,2.3,31)-.5)+.09*(vn(p,.7,32)-.5);side=ss(6.4,4.4,S)*(z>-6)
    for i,(t,a) in enumerate(((174.75,.75),(175.5,1.),(176.45,1.1),(177.3,.8),(178.35,.5))):
        d=yw-t-arch*(1-.13*i)-.42*(line(s,i,2.4,33)-.5);am=a*side*(.25+.75*ss(.20,.50,line(s,i,1.9,34)))*(.7+.6*line(s,i,.5,35));w=.085+.10*line(s,i,1.1,36)
        val=np.exp(-(np.abs(d)/w)**1.35);roll=np.exp(-((np.abs(d)-.36)/.22)**2);h+=am*(-.066*val+.028*roll);crease+=.36*am*val
    for i in range(20):
        t=174.4+i*.24;d=yw-t-arch*(1-.03*i)-.35*(line(s,i,1.2,43)-.5);am=side*ss(.52,.75,line(s,i,1.0,44))*ss(179.4,178,y);val=np.exp(-(np.abs(d)/.045)**1.5);h-=.010*am*val;crease+=.06*am*val
    # neck: two or three soft folds round it, the thin loose skin over them crossed by fine lines, and the two cords under the jaw
    n2=np.arctan2(x,z+10)*6.2;A2=abs(n2);nk=ss(159.6,157.8,y-.25*np.maximum(-z,0)*.4)*ss(-10.5,-6.5,z)
    yn=y+.05*n2**2*.35+.5*(vn(p,2.4,61)-.5)+.16*(vn(p,.6,62)-.5)
    for i,(t,a) in enumerate(((157.0,.8),(155.2,1.),(153.1,.75))):
        d=yn-t-.7*(line(n2,i,2.6,63)-.5);am=a*nk*(.25+.75*ss(.28,.6,line(n2,i,2.0,64)))*ss(9.5,5.5,A2);w=.13+.16*line(n2,i,1.2,65);val=np.exp(-(np.abs(d)/w)**1.25);h+=am*(-.075*val+.030*np.exp(-((np.abs(d)-.55)/.32)**2));crease+=.30*am*val
    for sg,o in ((1,71),(-1,72)):
        a,b=n2*.80+sg*y*.60,-sg*n2*.60+y*.80;q=vn(np.stack([a*.30,b*1.5,np.full_like(a,sg*3.)],-1),.42,o);rg=ss(.45,1.,1-abs(q*2-1));k=nk*(.35+.65*ss(.35,.65,vn(p,1.6,73)));k=k*ss(150.5,153.5,y);h-=.006*rg*k;crease+=.05*rg*k
    h+=.05*nk*np.exp(-((A2-1.75-.12*(157-y))/.42)**2)*ss(159,157,y)
    col=red(col,nk*(.10+.16*ss(.4,.75,vn(p,1.3,74))),(186,104,84))
    col=col*(1-np.array([.16,.24,.27],np.float32)*np.clip(crease,0,1.3)[...,None])
    pores=(vn(p,.13)-.5)*.35+(vn(p,.24,7)-.5)*.35;scal=ss(176,180,y);h+=.014*pores*(1-.6*scal)*(1-lip)+.010*lip*np.sin(x*22)
    col*=(1+.10*pores*(1-.5*scal))[...,None]
    r=np.random.default_rng(3);V=M['1']['POSITION'];cand=V[(V[:,1]>173.5)|((abs(V[:,0])>4.5)&(V[:,1]>164))]
    for i in range(46):
        c=cand[r.integers(len(cand))];rr=.1+r.random()**2*.32;d=np.sqrt(((p-c)**2).sum(-1));k=(.12+.25*r.random())*ss(rr*1.25,rr*.7,d+.2*rr*(vn(p,.15,11)-.5));col=red(col,k,(140,88,60))
    save(col,None,ok,'head',N);normal(h,p,ok0,N)
def part(m,t,n,N=1024):
    p,ok,ok0=raster(M[m],N);p=np.nan_to_num(p);col=tone(p);o=old(t,N);det=np.clip(o.mean(-1)/np.maximum(20,mblur(o,ok0,22)),.7,1.1);ax=abs(p[...,0]);x,y,z=p[...,0],p[...,1],p[...,2]
    det=np.where(ok0,det,1)
    if m=='2':f=ss(151,146,y);det=1+(det-1)*f
    col*=(1+(det-1)*.8)[...,None]
    if m=='2':pass
    if m=='3':
        col=red(col,.18*ss(64,74,ax)+.15*G(p,(42,138,-15.5),(3,4,2)));veins=ss(.9,.99,1-abs(vn(p,2.2,20)*2-1));col=red(col,.10*veins*ss(50,60,ax)*(1-ss(66,70,ax)),(110,110,130));col=red(col,.22*ss(.80,.88,vn(p,.45,2))*ss(44,54,ax)*(1-ss(66,72,ax)),(150,95,65))
    if m=='4':col=red(col,.16*G(p,(8.5,50,-2),(4,5,4))+.14*ss(26,18,y))
    if m=='2':col=red(col,.16*G(p,(0,146,-1),(7,6,6)))
    h=(det-1)*1.6+(vn(p,.2)-.5)*.35
    if m=='2':
        # chest hair, painted under the real strands: thick between and over the breast muscles, a line down over the belly
        front=ss(-9,-6,z);w=front*np.clip(1.1*np.exp(-(ax/8.5)**2)*ss(148,143,y)*ss(121,129,y)+.8*np.exp(-((ax-9.5)/4.5)**2-((y-133)/6)**2)+.8*np.exp(-(ax/2.6)**2)*ss(93,98,y)*ss(131,124,y)+.45*np.exp(-(ax/8)**2-((y-108)/8)**2),0,1)
        for k,sd in ((.2,61),(.13,62)):
            q=np.stack([x*2.2+.8*vn(p,1.2,sd),y*.45,z*.45],-1);s=ss(.76,.92,1-abs(vn(q,k*2.2,sd)*2-1));col=red(col,.38*s*w,(92,62,42));h+=.12*s*w
        col=red(col,.16*w,(110,78,56))
    save(col,h,ok,n,N if m!='2' else N)
{'head':head,'body':lambda:part('2','t1','body',768),'arm':lambda:part('3','t2','arm'),'leg':lambda:part('4','t3','leg',768)}[sys.argv[1]]()

if sys.argv[1]=='head':
    o=old('t9',512);L=o.mean(-1);d=L/np.maximum(12,blur(o,16).mean(-1));d=np.clip(d,.6,1.3);k=ss(-2,10,o[...,2]-o[...,0])[...,None];k=blur(np.repeat(k*255,3,2),5)/255
    yy,xx=np.mgrid[0:512,0:512];rib=1+.10*np.sin(xx*.9)[...,None];wool=np.array([205,198,184],np.float32)*rib;felt=np.array([150,104,70],np.float32)*(1+.25*(rng.random((512,512))-.5))[...,None]
    wm=np.zeros((512,512),np.float32);wm[225:305,40:245]=1;wm[295:480,0:262]=1;wm=blur(np.repeat(wm[...,None]*255,3,2),1.2)/255
    c=wool*wm+felt*(1-wm);sm=np.zeros((512,512),np.float32);sm[10:310,386:512]=1;c=c*(1-.45*sm[...,None]);d=1+(np.clip(L/np.maximum(25,blur(o,5).mean(-1)),.75,1.25)-1)*.4;c*=d[...,None];Image.fromarray(np.clip(c,0,255).astype(np.uint8)).save('/home/user/archies-world/lazy_tex/slip.jpg',quality=88)
