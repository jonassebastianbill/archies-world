from lib import *;import struct,time
# ---- pieces: each is (part, V simulated, F, R rest, ix, w, edge distance, ao)
def arm_f(p):ax=abs(p[:,0]);return ax-17.2-(p[:,1]-146)*-.03      # >0: sleeve
def region(field,keep,h=1.25):
    """base cloth from a level set, cut by keep(p)>0"""
    V,F=iso(field,h);k=keep(V);F=F[(k[F]>-3).any(1)];V,F=compact(V,F);V,F=clip(F,keep(V),V);F=big(V,F,200);return compact(V,F)
def hem(S,depth=.35,back=1.6,only=None,follow=True):
    """turned-in edge, so that openings show thick cloth instead of paper"""
    X,F,R,ix,w=S[:5];M=S[8]
    e=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);k=np.sort(e,1);_,inv,c=np.unique(k,axis=0,return_inverse=True,return_counts=True);b=e[c[inv.ravel()]==1]
    if only is not None:b=b[only[b].all(1)]
    n=vn(X,F);u,iv=np.unique(b,return_inverse=True);iv=iv.reshape(-1,2);m=len(u)
    t=np.zeros((m,3))
    d=X[b[:,1]]-X[b[:,0]];inw=np.cross(n[b[:,0]],d);inw/=np.maximum(np.linalg.norm(inw,axis=1),1e-9)[:,None]
    for a in range(3):t[:,a]=np.bincount(iv[:,0],inw[:,a],m)+np.bincount(iv[:,1],inw[:,a],m)
    t/=np.maximum(np.linalg.norm(t,axis=1),1e-9)[:,None]
    r0,r1,r2=X[u],X[u]-n[u]*depth-t*.02,X[u]-n[u]*depth+t*back;kd=cKDTree(X)
    for _ in range(2 if follow else 0):q0=kd.query(r2,k=4)[1];h=((r2[:,None]-X[q0])*n[q0]).sum(2).max(1);r2=r2-n[q0[:,0]]*np.maximum(h+depth*.9,0)[:,None]# the fold follows the cloth it is sewn to and never comes out through it
    V=np.concatenate([r0,r1,r2]);R2=np.concatenate([R[u],R[u]-n[u]*depth,R[u]-n[u]*depth+t*back])
    a,q=iv[:,0],iv[:,1];FF=np.concatenate([np.c_[q,a,a+m],np.c_[q,a+m,q+m],np.c_[q+m,a+m,a+2*m],np.c_[q+m,a+2*m,q+2*m]])
    nm=np.concatenate([n[u]*.6-t*.8,-n[u]*.5-t*.8,-n[u]]);nm/=np.linalg.norm(nm,axis=1)[:,None]
    return V,FF,R2,np.concatenate([ix[u]]*3),np.concatenate([w[u]]*3),np.r_[np.full(m,.0),np.full(m,.0),np.full(m,1.)],np.r_[np.full(m,.8),np.full(m,.5),np.full(m,.3)],nm,np.concatenate([M[u]]*3)
def overlay(S,f,lift,rim=True,flat=0):
    """a second layer of cloth lying on the first: f(rest)>0 is its outline, lift its height"""
    X,F,R,ix,w=S[:5];M=S[8]
    ww=np.zeros((len(X),102));np.put_along_axis(ww,ix,w,1)
    X2,F2,R2,W2,n2,M2=clip(F,f(R),X,R,ww,vn(X,F),M,snap=.12)
    if len(F2)==0:raise ValueError('empty overlay')
    if flat:X2=smooth(X2,F2,flat,.5,True)
    l=lift(R2) if callable(lift) else np.full(len(X2),float(lift));ee,c=edges(F2);bd=np.unique(ee[c==1]);n=vn(X2,F2);n2/=np.maximum(np.linalg.norm(n2,axis=1),1e-9)[:,None];Y=X2+n2*l[:,None]
    be=ee[c==1];ed=cKDTree(np.concatenate([X2[be[:,0]]*(1-t)+X2[be[:,1]]*t for t in np.arange(0,1,.125)])).query(X2)[0];i2=np.argsort(-W2,1)[:,:4];w2=np.take_along_axis(W2,i2,1);w2/=w2.sum(1)[:,None]
    out=[(Y,F2,R2,i2,w2,np.minimum(ed,5),np.ones(len(Y)),vn(Y,F2),M2)]
    if rim:
        e=np.concatenate([F2[:,[0,1]],F2[:,[1,2]],F2[:,[2,0]]]);k=np.sort(e,1);_,inv,c=np.unique(k,axis=0,return_inverse=True,return_counts=True);b=e[c[inv.ravel()]==1];u,iv=np.unique(b,return_inverse=True);iv=iv.reshape(-1,2);m=len(u);d=Y[b[:,1]]-Y[b[:,0]];iw=np.cross(n2[b[:,0]],d);iw/=np.maximum(np.linalg.norm(iw,axis=1),1e-9)[:,None];tt=np.stack([np.bincount(iv[:,0],iw[:,a],m)+np.bincount(iv[:,1],iw[:,a],m) for a in range(3)],1);tt/=np.maximum(np.linalg.norm(tt,axis=1),1e-9)[:,None];nt=n2[u]*.65-tt*.75
        V=np.concatenate([Y[u],X2[u]-n2[u]*.12]);a,q=iv[:,0],iv[:,1];out.append((V,np.concatenate([np.c_[q,a,a+m],np.c_[q,a+m,q+m]]),np.concatenate([R2[u],R2[u]-n2[u]*.7]),np.concatenate([i2[u]]*2),np.concatenate([w2[u]]*2),np.zeros(2*m),np.r_[np.full(m,.9),np.full(m,.45)],np.concatenate([nt,n2[u]*.1-tt]),np.concatenate([M2[u]]*2)))
    return out
def merge(L):
    o=0;r=[[] for _ in range(8)]
    for t in L:
        for j in range(8):r[j].append(t[j]+o if j==1 else t[j])
        o+=len(t[0])
    return [np.concatenate(q) for q in r]
def untangle(X,F):
    """single triangles that ended up folded over show as small dark specks: lay them flat again"""
    X=X.copy();e=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);n=len(X)
    for _ in range(40):
        f=np.cross(X[F[:,1]]-X[F[:,0]],X[F[:,2]]-X[F[:,0]]);f/=np.maximum(np.linalg.norm(f,axis=1),1e-9)[:,None];N=smooth(vn(X,F),F,3,.6);bad=(f*N[F].sum(1)).sum(1)<.35
        if not bad.any():break
        m=np.zeros(n,bool);m[F[bad]]=True;c=np.bincount(e.ravel(),minlength=n);A=np.stack([np.bincount(e[:,0],X[e[:,1],a],n)+np.bincount(e[:,1],X[e[:,0],a],n) for a in range(3)],1)/np.maximum(c,1)[:,None];X[m]=X[m]*.4+A[m]*.6
    return X
def shell(V0,F,X,legs=False):
    X=untangle(X,F)
    ix,w=weights(V0,F,legs=legs);e,c=edges(F);b=np.unique(e[c==1]);ed=np.minimum(cKDTree(V0[b]).query(V0)[0],5) if len(b) else np.full(len(V0),5.);return X,F,V0,ix,w,ed,ao(X,F),vn(X,F),skinpt(smooth(X,F,8,.6,True),F)
def split(S,f,snap=.2):
    X,F,R,ix,w,ed,sh,nm,M=S;ww=np.zeros((len(X),102));np.put_along_axis(ww,ix,w,1);out=[]
    for sg in(1,-1):
        X2,F2,R2,W2,e2,s2,n2,M2=clip(F,sg*f(R),X,R,ww,ed,sh,nm,M,snap=snap);i2=np.argsort(-W2,1)[:,:4];w2=np.take_along_axis(W2,i2,1);out.append((X2,F2,R2,i2,w2/w2.sum(1)[:,None],e2,s2,n2/np.linalg.norm(n2,axis=1)[:,None],M2))
    return out
def skinpt(V,F):
    p=V.copy()
    for _ in range(3):p=p-grad(p)*sdf(p)[:,None]
    k=ss(100,88,V[:,1])[:,None]*(abs(V[:,0:1])<40);p=p*(1-k)+V*k;return smooth(p,F,10,.6)
def armc(p):
    ax=abs(p[:,0]);return np.interp(ax,[20,32,42,60],[147.5,142.3,136.7,127]),np.interp(ax,[20,42,60],[-11,-11.5,-10.5])
def neckline(p,r,y0=146.):
    """keep the cloth outside a round neck opening"""
    return np.maximum(np.hypot(p[:,0],p[:,2]+10.3+(p[:,1]-152)*-.35)-r,y0-p[:,1])
def button(S,c,front=1,r=.75,h=.28,axis=None):
    """a round button on the cloth at rest point c (x,y), on the front or the back"""
    X,F,R,ix,w=S[:5];q=R[:,2]*front;d=np.hypot(R[:,0]-c[0],R[:,1]-c[1])+np.where(q>np.median(q),0,99) if axis is None else np.linalg.norm(R-np.array(c),axis=1)
    i=int(np.argmin(d));k=np.argsort(np.linalg.norm(X-X[i],axis=1))[:8];n=vn(X,F)[k].mean(0);n/=np.linalg.norm(n);o=X[i].copy()
    if axis is None:o[:2]+=np.array(c)-R[i,:2]
    t=np.cross(n,[0,1,0.01]);t/=np.linalg.norm(t);b=np.cross(n,t);rings=[(0,.6),(.55,.6),(.72,1.),(.92,.9),(1,.45),(1,-.3)];V=[o+n*h*.6];U=[(0,0)];m=14
    for rr,hh in rings[1:]:
        for a in range(m):an=a*2*np.pi/m;V.append(o+n*h*hh+(t*np.cos(an)+b*np.sin(an))*r*rr);U.append((np.cos(an)*rr,np.sin(an)*rr))
    FF=[(0,1+a,1+(a+1)%m) for a in range(m)]
    for j in range(len(rings)-2):
        for a in range(m):p,q_=1+j*m+a,1+j*m+(a+1)%m;FF+=[(p,p+m,q_),(q_,p+m,q_+m)]
    V=np.array(V);FF=np.array(FF);nn=vn(V,FF)
    if (nn[0]*n).sum()<0:FF=FF[:,::-1];nn=-nn
    U=np.array(U);Rr=np.c_[U,np.zeros(len(U))]+0.;Rr=np.c_[U[:,0]*1.0,U[:,1]*1.0,np.zeros(len(U))]
    return V,FF,Rr,np.repeat(ix[i:i+1],len(V),0),np.repeat(w[i:i+1],len(V),0),np.full(len(V),5.),np.ones(len(V)),nn,np.repeat(S[8][i][None],len(V),0)
def raised(S,up,top,lo=58,hi=92):
    """trousers worn higher: the waist goes up by `up` cm, the crotch a little less, the legs stay; the cloth keeps its distance from the skin"""
    X,M=S[0],S[8];f0=samp(D,X);a=1-ss(19,23,abs(M[:,0]))*ss(99,104,X[:,1]);g=lambda y:up*ss(lo,hi,y)*(1-ss(top,top+18,y))*a;X1=X+np.c_[0*X[:,0],g(X[:,1]),0*X[:,0]];k=(a*ss(80,94,X[:,1])*(1-ss(top+8,top+18,X[:,1])))[:,None]
    for _ in range(3):X1=X1-grad(X1)*[1,0,1]*(samp(D,X1)-f0)[:,None]*k
    return (X1,)+tuple(S[1:8])+(M+np.c_[0*M[:,0],g(M[:,1]),0*M[:,0]],)
def write(name,pieces,up=0,parts=(2,10,11,14,15),top=103,**kw):
    """pieces: list of (part code, tuple). One mesh for each outfit."""
    A=[[] for _ in range(9)];o=0
    for part,S in pieces:
        if up and part in parts:S=raised(S,up,top,**kw)
        X,F,R,ix,w,ed,sh,nm,M=S
        for j,v in enumerate((X,F+o,R,ix,w,ed,sh,nm)):A[j].append(v)
        A[8].append(np.c_[M,np.full(len(X),part)]);o+=len(X)
    X,F,R,ix,w,ed,sh,nm,M=[np.concatenate(a) for a in A];n=len(X);assert n<65536
    W=np.round(w*255).astype(int);W[:,0]+=255-W.sum(1)
    buf=b''.join([np.round(X*100).astype('<i2').tobytes(),np.round(R*100).astype('<i2').tobytes(),np.round(M[:,:3]*100).astype('<i2').tobytes(),F.astype('<u2').tobytes()]);buf+=b'\0'*(-len(buf)%4)
    buf+=np.clip(np.round(nm*127),-127,127).astype('i1').tobytes()+ix.astype('u1').tobytes()+W.astype('u1').tobytes()+M[:,3].astype('u1').tobytes()+np.round(np.clip(ed,0,5)*51).astype('u1').tobytes()+np.round(sh*255).astype('u1').tobytes()
    open(f'../../cloth70/{name}.bin','wb').write(struct.pack('<II',n,len(F))+buf);print(name,'verts',n,'tris',len(F),'kB',len(buf)//1024)

lim=lambda p:156.7+np.clip(-4.5-p[:,2],0,12)*.36   # where cloth ends round the neck
fr=lambda p:p[:,2]>-7.5
mn=lambda *a:np.minimum.reduce(np.broadcast_arrays(*a))
def evenhem(V,X,y0,span=9.):
    """the lowest part of a trouser leg falls as one even tube on the shoe: no ragged edge, only soft folds higher up"""
    X=X.copy()
    for sg in(1,-1):
        m=(V[:,0]*sg>0)&(V[:,1]<y0+span);c=np.array([X[m&(V[:,1]<y0+3),0].mean(),X[m&(V[:,1]<y0+3),2].mean()])
        a=np.arctan2(V[m,0]-c[0],V[m,2]-c[1]);t=(V[m,1]-y0)/span;x=X[m,0]-c[0];z=X[m,2]-c[1]
        B=np.stack([f*t**q for q in range(3) for f in [np.ones(len(a))]+[g(n*a) for n in(1,2,3) for g in(np.sin,np.cos)]],1)
        Y=np.stack([x,X[m,1],z],1);W=np.linalg.solve(B.T@B+1e-3*np.eye(B.shape[1]),B.T@Y);N=B@W;N[:,0]+=c[0];N[:,2]+=c[1];k=ss(y0+span-1,y0+span*.45,V[m,1])[:,None];X[m]=X[m]*(1-k)+N*k
    return X

def trousers(P,top=96,hemy=20.5,flare=1.8,o=1.5,crease=1,axl=1.07,crl=1.01,elastic=0,h=1.35,g=.005,tuck=0):
    z=np.clip((XG[...,1]-22)/40,0,1);of=o+(1-z)*(flare)-tuck*ss(93.5,97,XG[...,1])# tuck: the waist lies close to him under a jacket
    fld=np.where(XG[...,1]<30,samp(D,np.stack([XG[...,0],np.maximum(XG[...,1],30.),XG[...,2]],-1).reshape(-1,3)).reshape(D.shape),D)-of
    if elastic:fld=fld+(o+flare-1.1)*ss(33,hemy+1,XG[...,1])
    fld=np.where(XG[...,1]<77,np.maximum(fld,.45-abs(XG[...,0])),fld)
    V,F=region(fld,lambda p:np.minimum(np.minimum(p[:,1]-hemy,top-p[:,1]),30-abs(p[:,0])),h)
    cx=lambda p:abs(p[:,0])-8.8
    X=V.copy();k=ss(84,72,V[:,1])*.9*crease  # pressed crease front and back
    a=np.arctan2(cx(V),V[:,2]+6.5);X[:,2]+=k*(np.exp(-(a/.28)**2)*1.1-np.exp(-((np.pi-abs(a))/.28)**2)*1.1)
    def post(X,V):X[:,1]=np.where(V[:,1]<40,np.maximum(X[:,1],hemy-.6+ss(-7,0,V[:,2])*3.2),X[:,1]);return X
    X=sim(X,F,axl,crl,lambda p:.9+1.3*ss(27,22,p[:,1]),np.maximum(ss(90,96,V[:,1]),ss(27,25.5,V[:,1])*elastic),post,steps=170,bend=.3 if crease else .05,noise=.25,grav=g)
    k=ss(33,25,V[:,1])[:,None]*(0 if elastic else .85);X=X*(1-k)+smooth(X,F,25,.6)*k;m=V[:,1]<hemy+.3;X[m,1]=X[m,1]*.4+.6*smooth(X,F,40,.6)[m,1]
    if not elastic:X=evenhem(V,X,hemy)
    S=shell(V,F,X,True);P+=[(2,S),(2,hem(S,only=V[:,1]<40,back=.6,follow=bool(elastic)))];return S

def waistband(P,S,lo=97.3,hi=101.2,belt=True,pockets=True):
    P+=[(14,q) for q in overlay(S,lambda p:mn(p[:,1]-lo,hi-p[:,1]),.3)]
    if belt:
        P+=[(10,q) for q in overlay(S,lambda p:mn(p[:,1]-lo-.45,hi-.45-p[:,1]),.55)]
        loops=lambda p:np.where(p[:,2]>-5,mn(.55-abs(abs(p[:,0])-6.6),p[:,1]-lo+.25,hi+.2-p[:,1]),np.where(p[:,2]<-8,mn(.6-np.minimum(abs(p[:,0]),abs(abs(p[:,0])-9)),p[:,1]-lo+.25,hi+.2-p[:,1]),-9));P+=[(14,q) for q in overlay(S,loops,.85)]
        bk=lambda p:np.where(fr(p),np.minimum(mn(2.5-abs(p[:,0]),p[:,1]-lo-.1,hi-.1-p[:,1]),-mn(1.75-abs(p[:,0]),p[:,1]-lo-.85,hi-.85-p[:,1])),-9);sq=[(-2.4,yy:=lo+.1),(2.3,yy),(2.3,hi-.1),(-2.4,hi-.1),(-2.4,yy)];pp=[];[pp.extend([(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t) for t in np.linspace(0,1,7)[:-1]]) for a,b in zip(sq,sq[1:])];P.append((11,cord(S,pp+[sq[0]],.27,.62)));P.append((11,cord(S,[(x,(lo+hi)/2) for x in np.linspace(-2.4,2.5,8)],.2,.85)))
    if pockets:
        def bp(p):ax=abs(p[:,0]);yk=89+ax*.33;return np.where(p[:,2]<-9,mn(ax-3.6,12.4-ax,yk-1.3-p[:,1],(p[:,1]-76.5-abs(ax-8)*.42)),-9)
        P+=[(15,q) for q in overlay(S,bp,.16,flat=2)]
def turncollar(P,S,part,vw,pt=9.4,low=148.2,depth=4.6,lift=1.0,top=.4,L=lim,slope=.35,rmax=11.2):
    """a fold-over collar: close to the neck at the top, standing off below, with points in front"""
    def f(p):
        ax=abs(p[:,0]);y=p[:,1];z=p[:,2];k=ss(-4.5,-9,z);lo=(low+np.where(ax<pt,(pt-ax)*slope,(ax-pt)*1.6))*(1-k)+(L(p)-depth)*k;return np.minimum(np.minimum(y-lo,rmax+2.4*ss(-9,-3.5,z)-np.hypot(ax,z+10.3)),np.where(z>-7,ax-vw(y)-.02,9))
    P+=[(part,q) for q in overlay(S,f,lambda p:top+lift*np.clip((L(p)-p[:,1])/7,0,1),flat=5)]
def cuff(P,S,part,lo,lift=.3):
    P+=[(part,q) for q in overlay(S,lambda p:np.minimum(abs(p[:,0])-lo,99),lift,flat=3)]

def cord(S,path,r,lift=.1):
    """a round string lying on the cloth along (x,y) points in front"""
    X,F,R,ix,w=S[:5];M=S[8];fz=np.flatnonzero(X[:,2]>-7);T=cKDTree(X[fz][:,:2]);P=np.array(path,float);d,i=T.query(P,k=6);i=fz[i];k=1/(d+.2)**2;k/=k.sum(1)[:,None];z=(X[i][:,:,2]*k).sum(1);n=(vn(X,F)[i]*k[:,:,None]).sum(1);n/=np.linalg.norm(n,axis=1)[:,None]
    C=np.c_[P,z]+n*(r+lift);t=np.gradient(C,axis=0);t/=np.linalg.norm(t,axis=1)[:,None];b=np.cross(t,n);b/=np.linalg.norm(b,axis=1)[:,None];n=np.cross(b,t);m=7;V=[];N_=[]
    for a in range(m):q=n*np.cos(a*2*np.pi/m)+b*np.sin(a*2*np.pi/m);V.append(C+q*r);N_.append(q)
    V=np.stack(V,1).reshape(-1,3);N_=np.stack(N_,1).reshape(-1,3);FF=[]
    for j in range(len(P)-1):
        for a in range(m):p,q=j*m+a,j*m+(a+1)%m;FF+=[(p,q,p+m),(q,q+m,p+m)]
    FF=np.array(FF);f=np.cross(V[FF[:,1]]-V[FF[:,0]],V[FF[:,2]]-V[FF[:,0]])
    if (f*N_[FF[:,0]]).sum()<0:FF=FF[:,::-1]
    j=np.repeat(i[:,0],m);return V,FF,V.copy(),ix[j],w[j],np.full(len(V),5.),np.ones(len(V)),N_,M[j]
