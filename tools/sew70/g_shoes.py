from garm import *
import garm
# coordinates while modelling: x across (outer side +), y from heel 0 to toe L, z up from the ground
L=29.6
def crv(xs,ys):
    from scipy.interpolate import PchipInterpolator as P;return P(xs,ys)
def last(point=0.,wide=1.):
    out=crv([0,.02,.08,.2,.36,.55,.68,.8,.9,.96,.99,1.],[0,1.6,3.05,3.55,3.75,4.75,5.25,5.0-.45*point,3.9-1.0*point,2.6-.8*point,1.35-.4*point,0]);inn=crv([0,.02,.08,.2,.36,.55,.68,.8,.9,.96,.99,1.],[0,1.6,3.0,3.35,3.05,3.75,4.75,4.7-.2*point,3.75-.7*point,2.5-.7*point,1.3-.35*point,0])
    mid=crv([0,.3,.6,.8,1.],[0,0,-.1,-.35,-.6]);return (lambda t:mid(t)+wide*out(t)),(lambda t:mid(t)-wide*inn(t)),mid
def upper(ot,inn,sole,h,p,nu=120,nv=56):
    """the upper as a dome over the last; returns V, F, and R=(side angle 0..1, along, height)"""
    ts=(1-np.cos(np.pi*(np.arange(nu)+.5)/nu))/2;V=[]
    for t in ts:
        a=np.linspace(0,np.pi,nv);c,s=np.cos(a),np.sin(a);q=p(t);o_,i_=ot(t),inn(t);m=(o_+i_)/2;w=(o_-i_)/2
        x=np.sign(c)*abs(c)**(2/ q)*w;z=s**(2/q)*h(t);lean=1-.10*np.clip(z/9,0,1)  # leans in above
        V.append(np.c_[m+x*lean*(1-.10*np.clip(z/8,0,1)),np.full(nv,t*L),sole(t)+z])
    V=np.array(V).reshape(-1,3);i=np.arange(nu-1)[:,None]*nv+np.arange(nv-1);a=i.ravel();F=np.concatenate([np.c_[a,a+nv,a+1],np.c_[a+1,a+nv,a+nv+1]])
    k=len(V);V=np.r_[V,[[ (ot(0.002)+inn(.002))/2,0,sole(0)+h(0.001)*.4]],[[(ot(.999)+inn(.999))/2,L,sole(1)+h(1)*.4]]]
    F=np.r_[F,[(k,j+1,j) for j in range(nv-1)],[(k+1,(nu-1)*nv+j,(nu-1)*nv+j+1) for j in range(nv-1)]]
    n=vn(V,F);
    if (n[:,2]*(V[:,2]>V[:,2].mean())).sum()<0:F=F[:,::-1]
    return V,F
def S_(V,F,X=None):
    n=len(V);w=np.zeros((n,4));w[:,0]=1;e,c=edges(F);b=np.unique(e[c==1]);ed=np.minimum(cKDTree(V[b]).query(V)[0],5) if len(b) else np.full(n,5.);return V,F,V.copy(),np.tile(np.arange(4),(n,1)),w,ed,np.ones(n),vn(V,F),V.copy()
def sole(ot,inn,z0,z1,prof,n=150):
    """a sole: the footprint swept through a side profile [(share of height, grows by cm)]"""
    t=(1-np.cos(np.pi*np.arange(n//2+1)/(n//2)))/2;out=np.c_[ot(t),t*L];i=np.c_[inn(t),t*L][::-1][1:-1];C=np.r_[out,i];m=len(C);d=np.roll(C,-1,0)-np.roll(C,1,0);N_=np.c_[d[:,1],-d[:,0]];N_/=np.maximum(np.linalg.norm(N_,axis=1),1e-9)[:,None]
    if (N_*(C-C.mean(0))).sum()<0:N_=-N_
    V=[]
    for h,g in prof:tt=C[:,1]/L;V.append(np.c_[C+N_*g,z0(tt)+(z1(tt)-z0(tt))*h])
    V=np.concatenate(V);k=len(prof);a=(np.arange(k-1)[:,None]*m+np.arange(m)).ravel();b=(np.arange(k-1)[:,None]*m+(np.arange(m)+1)%m).ravel();F=np.concatenate([np.c_[a,b,a+m],np.c_[b,b+m,a+m]])
    for lay,s in((0,-1),(k-1,1)):
        # flat caps, paired across
        r=lay*m+np.arange(m);h=m//2;T=[]
        for j in range(h):
            p,q,u,v=r[j],r[j+1],r[(m-j)%m],r[m-j-1];T+=[(p,q,v),(p,v,u)]
        T=np.array(T);nn=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]])[:,2].sum();F=np.r_[F,T if nn*s>0 else T[:,::-1]]
    n_=vn(V,F);c=V.mean(0)
    f=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);
    side=len(a)*2
    if (f[:side]*(V[F[:side,0]]-c)*[1,1,0]).sum()<0:F[:side]=F[:side][:,::-1]
    return V,F
def flat(S):
    """hard edges: every triangle keeps its own points where the surface bends sharply"""
    V,F=S;f=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);f/=np.maximum(np.linalg.norm(f,axis=1),1e-9)[:,None];g=(abs(f[:,2])>.7).astype(int)+2*(f[:,2]<0)*(abs(f[:,2])>.7);k=F+(g*len(V))[:,None];u,inv=np.unique(k,return_inverse=True);return V[u%len(V)],inv.reshape(-1,3)
def tube(pts,r,m=8):
    C=np.array(pts,float);t=np.gradient(C,axis=0);t/=np.linalg.norm(t,axis=1)[:,None];u=np.cross(t,[0,0,1.]);u/=np.maximum(np.linalg.norm(u,axis=1),1e-6)[:,None];v=np.cross(u,t);r=np.broadcast_to(r,len(C));V=np.stack([C+(u*np.cos(a)+v*np.sin(a))*r[:,None] for a in np.arange(m)*2*np.pi/m],1).reshape(-1,3);F=[]
    for j in range(len(C)-1):
        for a in range(m):p,q=j*m+a,j*m+(a+1)%m;F+=[(p,q,p+m),(q,q+m,p+m)]
    F=np.array(F);f=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);
    if (f*(V[F[:,0]]-np.repeat(C,m,0)[F[:,0]])).sum()<0:F=F[:,::-1]
    return S_(V,F)
def loop(V,F,S):
    """the border of the ankle opening as an ordered line"""
    e=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);k=np.sort(e,1);_,inv,c=np.unique(k,axis=0,return_inverse=True,return_counts=True);b=e[c[inv.ravel()]==1];nx={int(a):int(q) for a,q in b};best=[]
    seen=set()
    for s in nx:
        if s in seen:continue
        l=[s];seen.add(s)
        while nx.get(l[-1]) is not None and nx[l[-1]] not in seen:l.append(nx[l[-1]]);seen.add(l[-1])
        if V[l][:,2].mean()>5 and len(l)>len(best):best=l
    P=V[best];s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(np.r_[P,P[:1]],axis=0),axis=1))];q=np.linspace(0,s[-1],70);P=np.r_[P,P[:1]];return np.stack([np.interp(q,s,P[:,i]) for i in range(3)],1)
def finish(name,P):
    Q=[]
    for part,S in P:
        r=[]
        for j,v in enumerate(S):
            if j in(0,2,7,8):v=np.c_[v[:,1],v[:,2],v[:,0]]   # x heel to toe, y up, z across
            r.append(v)
        f=r[1]
        # the axes were turned by a cyclic swap, so the winding stays
        Q.append((part,tuple(r)))
    write(name,Q)
def lace(S,rows,wid,r,flatk=1.,cross=True):
    """laces across the throat, from eyelet to eyelet"""
    V=S[0];T=cKDTree(V[:,:2]);top=V[:,2]>4;T=cKDTree(V[top][:,:2]);Z=V[top][:,2];out=[]
    zf=lambda x,y:np.sort(Z[T.query(np.c_[x,y],k=5)[1]],1).mean(1)
    k=np.linspace(-1,1,15)
    for i in range(len(rows)):
        y=rows[i];x=k*wid;out.append(np.c_[x+cx(y),np.full(15,y),zf(x+cx(y),np.full(15,y))+r*1.1+.10*(1-k**2)])
        if cross and i+1<len(rows):
            for s in(1,-1):yy=y+(rows[i+1]-y)*(k*s+1)/2;out.append(np.c_[x+cx(y),yy,zf(x+cx(y),yy)+r*.9+.12*(1-k**2)+(.12 if s>0 else 0)])
    return [tube(q,r) for q in out]
def bow(c,r,sz):
    a=np.linspace(0,1,26);out=[]
    for s in(1,-1):
        th=a*2*np.pi;out.append(np.c_[c[0]+s*sz*(1-np.cos(th))*.75,c[1]+sz*.42*np.sin(th)*np.sin(th/2)+0*a,c[2]+.35-((1-np.cos(th))*.75)**2*.45*sz/2.2+.18*np.sin(th)]);b=np.linspace(0,1,14);out.append(np.c_[c[0]+s*(.2+1.5*b)*sz*.6,c[1]+1.9*b*sz*.5,c[2]+.3-1.0*b**1.6*sz*.6])
    out.append(np.c_[c[0]+np.linspace(-.28,.28,5),np.full(5,c[1]),c[2]+.42-.1*np.linspace(-1,1,5)**2]);return [tube(q,r*(1.5 if i==4 else 1)) for i,q in enumerate(out)]
# ---------- sneakers ----------
ot,inn,mid=last();cx=lambda y:float(mid(y/L))
z0=lambda t:.0+1.3*np.clip((t-.78)/.22,0,1)**2+.5*np.clip((.05-t)/.05,0,1);z1=lambda t:np.interp(t,[0,.3,.55,.8,1],[3.0,2.9,2.5,2.35,2.9])
h=crv([0,.03,.1,.22,.36,.46,.6,.74,.86,.95,1.],[3.2,4.6,6.0,6.7,7.6,7.2,5.5,4.1,3.45,2.6,1.2]);p=lambda t:np.interp(t,[0,.3,.6,1],[2.6,2.3,2.3,2.5])
V,F=upper(ot,inn,lambda t:z1(t)-.5,h,p)
rim=lambda y:np.interp(y/L,[0,.04,.2,.34,.42,.5],[8.4,8.3,6.9,8.4,10.2,20.])
def op(q):# keep outside the ankle opening and the throat
    ax=abs(q[:,0]-mid(q[:,1]/L));a=np.where(q[:,1]<L*.43,rim(q[:,1])-q[:,2],9);b=np.where((q[:,1]>L*.36)&(q[:,1]<L*.68),ax-np.interp(q[:,1]/L,[.36,.62,.66,.68],[1.9,1.35,.8,0.]),9);return np.minimum(a,b)
V,F=clip(F,op(V),V);F=big(V,F,100);V,F=compact(V,F);S=S_(V,F);P=[(0,S),(0,hem(S,depth=.25,back=1.2,only=V[:,2]>4.5))]
t_=lambda q:q[:,1]/L;ax_=lambda q:abs(q[:,0]-mid(q[:,1]/L))
P+=[(1,q) for q in overlay(S,lambda q:np.where(q[:,2]>4,mn(np.interp(t_(q),[.30,.36,.62,.70],[1.9,3.9,3.1,1.9])-ax_(q),t_(q)*L-.345*L,.735*L-q[:,1]),-9),.18)]      # eyestay
P+=[(1,q) for q in overlay(S,lambda q:mn(q[:,1]-(.80*L+.32*np.clip(5.6-q[:,2],0,9)*0-(ax_(q)/3.6)**2*1.9),99),.16)]                       # toe cap
P+=[(2,q) for q in overlay(S,lambda q:mn(.165*L+np.clip(7-q[:,2],0,9)*.45-q[:,1],7.4-q[:,2]*.0-0*q[:,0]),.18)]                              # heel counter
P+=[(2,q) for q in overlay(S,lambda q:np.where(ax_(q)>1.2,np.maximum(.62-abs(q[:,1]-.40*L-(6.8-q[:,2])*.95),.62-abs(q[:,1]-.475*L-(6.8-q[:,2])*.95)),-9),.15)]  # two slanting stripes
# tongue
tv,tf=upper(ot,inn,lambda t:z1(t)-.5,crv([0,.3,.40,.46,.6,.74,1.],[5,6.6,8.0,7.3,5.45,3.9,1.]),p);ttv=tv.copy();tv,tf=clip(tf,mn(2.35-abs(tv[:,0]-mid(np.clip(tv[:,1]/L,0,1))),tv[:,1]-.315*L,.70*L-tv[:,1],np.where(tv[:,2]>5,9,-9)),tv);lift=ss(.43*L,.31*L,tv[:,1]);tv[:,2]+=2.6*lift-.12;tv[:,1]-=.4*lift
T=S_(tv,tf);P+=[(3,T),(3,hem(T,depth=.6,back=.8))]
P+=[(4,q) for q in lace(S,[.645*L,.60*L,.555*L,.51*L,.465*L,.42*L],1.75,.19)];zt=float(np.sort(S[0][(abs(S[0][:,1]-.40*L)<1)&(abs(S[0][:,0])<2.6)][:,2])[-1]);P+=[(4,q) for q in bow((cx(.405*L),.40*L,zt+.75),.17,2.3)]
lp=loop(S[0],S[1],S);k=lp[:,1]<.36*L;pts=lp[np.roll(np.arange(70),-int(np.argmin(np.where(k,0,1)*0+abs(lp[:,1]-.36*L)+(lp[:,0]<0)*9)))]
P.append((5,tube(lp+[0,0,-.12],np.where(lp[:,1]<.37*L,.42,.10))))
sv,sf=flat(sole(ot,inn,z0,z1,[(0,-.25),(.06,.05),(.30,.12),(.33,.02),(.38,.02),(.41,.13),(.80,.10),(.93,.04),(1.,-.1)]));P.append((6,S_(sv,sf)))
finish('sneakers',P)
# ---------- black leather shoes ----------
ot,inn,mid=last(.75,.93)
z0=lambda t:np.interp(t,[0,.24,.25,.26,.45,.75,1],[0,0,0,0,0,0,.9])*1.;z1=lambda t:np.interp(t,[0,.25,.45,.8,1],[2.9,2.6,1.5,.95,1.55])
zb=lambda t:np.interp(t,[0,.25,.45,.8,1],[2.3,2.0,.75,.1,.85])
h=crv([0,.03,.1,.22,.36,.46,.6,.74,.86,.95,1.],[3.0,4.3,5.6,6.3,7.4,6.8,5.1,3.75,3.0,2.2,1.0]);V,F=upper(ot,inn,lambda t:z1(t)-.3,h,p)
# creases where the toes bend
V[:,2]-=(.13*np.exp(-((V[:,1]-.655*L+.12*abs(V[:,0]))/.22)**2)+.10*np.exp(-((V[:,1]-.69*L+.10*abs(V[:,0]))/.2)**2))*ss(3.2,4.4,V[:,2])
rim=lambda y:np.interp(y/L,[0,.04,.2,.33,.40,.46],[7.7,7.6,6.1,7.6,9.4,20.])
def op(q):ax=abs(q[:,0]-mid(q[:,1]/L));return np.minimum(np.where(q[:,1]<L*.42,rim(q[:,1])-q[:,2],9),np.where((q[:,1]>L*.34)&(q[:,1]<L*.55),ax-np.interp(q[:,1]/L,[.34,.5,.55],[1.1,.5,0.]),9))
V,F=clip(F,op(V),V);F=big(V,F,100);V,F=compact(V,F);S=S_(V,F);P=[(0,S),(0,hem(S,depth=.18,back=1.2,only=V[:,2]>4.5))]
P+=[(1,q) for q in overlay(S,lambda q:.56*L-q[:,1]-(ax_(q)/3.4)**2*2.2,.13)]   # quarters with the lace holes
P+=[(1,q) for q in overlay(S,lambda q:q[:,1]-(.775*L-(ax_(q)/3.6)**2*.9),.10)]    # toe cap
tv,tf=upper(ot,inn,lambda t:z1(t)-.3,crv([0,.3,.40,.46,.6,.74,1.],[5,6.4,7.4,6.75,5.0,3.6,1.]),p);tv,tf=clip(tf,mn(1.9-abs(tv[:,0]-mid(np.clip(tv[:,1]/L,0,1))),tv[:,1]-.32*L,.58*L-tv[:,1],np.where(tv[:,2]>4,9,-9)),tv);lift=ss(.42*L,.32*L,tv[:,1]);tv[:,2]+=1.7*lift-.1;T=S_(tv,tf);P+=[(3,T),(3,hem(T,depth=.3,back=.8))]
P+=[(4,q) for q in lace(S,[.525*L,.485*L,.445*L,.405*L],1.45,.11,cross=False)];zt=float(np.sort(S[0][(abs(S[0][:,1]-.39*L)<1)&(abs(S[0][:,0])<2.6)][:,2])[-1]);P+=[(4,q) for q in bow((cx(.39*L),.385*L,zt+.5),.10,2.0)]
sv,sf=flat(sole(ot,inn,zb,z1,[(0,-.1),(.1,.12),(.55,.18),(.62,.30),(.95,.30),(1.,.2)]));P.append((6,S_(sv,sf)))
hv,hf=sole(ot,inn,lambda t:0*t,lambda t:0*t+2.4,[(0,-.05),(.08,.06),(1.,.12)]);hv,hf=clip(hf,.27*L-hv[:,1],hv);
# close the front of the heel
b=hv[abs(hv[:,1]-.27*L)<.02];x0,x1=b[:,0].min(),b[:,0].max();n=len(hv);hv=np.r_[hv,[[x0,.27*L,0],[x1,.27*L,0],[x1,.27*L,2.4],[x0,.27*L,2.4]]];hf=np.r_[hf,[[n,n+2,n+1],[n,n+3,n+2]]];hv,hf=flat((hv,hf));P.append((7,S_(hv,hf)))
finish('leather',P)
# ---------- rubber boots ----------
ot,inn,mid=last(-.1,1.0)
z0=lambda t:.0+1.0*np.clip((t-.8)/.2,0,1)**2+np.where((t>.27)&(t<.42),.9,0.);z1=lambda t:np.interp(t,[0,.3,.42,.8,1],[2.9,2.8,2.0,1.9,2.6])
h=crv([0,.03,.1,.22,.36,.46,.6,.74,.86,.95,1.],[3.4,5.0,6.8,8.2,8.6,7.6,5.9,4.7,4.1,3.1,1.4]);V,F=upper(ot,inn,lambda t:z1(t)-.4,h,p)
V,F=clip(F,np.where(V[:,1]<.45*L,8.6-V[:,2],9),V);F=big(V,F,100);V,F=compact(V,F);S=S_(V,F);P=[(0,S)]
# the shaft: rings from the ankle to under the knee, with soft wrinkles over the instep
R=[];m=60
for i in range(64):
    k=i/63;zz=6.4+k*31.5;a=np.arange(m)*2*np.pi/m;f=ss(0,.22,k);ry=(6.35*(1-f)+(5.6+1.5*ss(.25,.9,k))*f);rx=(3.6*(1-f)+(4.7+1.6*ss(.25,.9,k))*f);yc=(6.1*(1-f)+(5.6-.4*k)*f);wr=.28*np.sin(zz*2.1+1.2*np.sin(a*2))*np.exp(-((zz-11.5)/3.6)**2)*(.6+.4*np.sin(a))+.10*np.sin(zz*.9+a*2)*ss(14,18,zz)*ss(36,30,zz)
    R.append(np.c_[(rx+wr)*np.cos(a),yc+(ry+wr)*np.sin(a),np.full(m,zz)])
V=np.concatenate(R);a=(np.arange(63)[:,None]*m+np.arange(m)).ravel();b=(np.arange(63)[:,None]*m+(np.arange(m)+1)%m).ravel();F=np.concatenate([np.c_[a,b,a+m],np.c_[b,b+m,a+m]]);
if (vn(V,F)*(V-[0,5.8,0])*[1,1,0]).sum()<0:F=F[:,::-1]
VT,FT=V,F
P+=[(1,q) for q in overlay(S,lambda q:mn(q[:,1]-(.74*L-(ax_(q)/4)**2*1.2),99),.14)];P+=[(1,q) for q in overlay(S,lambda q:mn(.13*L-q[:,1],6.2-q[:,2]),.16)]
sv,sf=flat(sole(ot,inn,z0,z1,[(0,-.1),(.06,.15),(.45,.22),(.5,.08),(.56,.08),(.6,.24),(.97,.2),(1.,.05)]));P.append((6,S_(sv,sf)))
finish('boots',P)
T=S_(VT,FT);P=[(0,T),(0,hem(T,depth=.35,back=4.,only=V[:,2]>30))];P+=[(1,q) for q in overlay(T,lambda q:q[:,2]-36.2,.16)]
finish('bootleg',P)
