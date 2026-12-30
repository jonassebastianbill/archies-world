import json,numpy as np,scipy.sparse as sp,sys,os
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter,map_coordinates
from skimage.measure import marching_cubes
import gpytoolbox as gt
B=json.load(open('body.json'))
def mesh(n):
    d=B[n][0];return np.array(d['p'],float).reshape(-1,3),np.array(d['i']).reshape(-1,3),np.array(d['si']).reshape(-1,4),np.array(d['sw'],float).reshape(-1,4)
PS=[mesh('Std_Skin_'+n) for n in('Head','Body','Arm','Leg')]
o=0;F=[]
for p,i,_,_ in PS:F.append(i+o);o+=len(p)
BV=np.concatenate([p[0] for p in PS]);BF=np.concatenate(F);BSI=np.concatenate([p[2] for p in PS]);BSW=np.concatenate([p[3] for p in PS])
O=np.array([-84.,0.,-42.]);H=1.0;N=(169,190,82)
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def grid():
    f='sdf.npy'
    if os.path.exists(f):return np.load(f)
    a,b,c=BV[BF[:,0]],BV[BF[:,1]],BV[BF[:,2]];n=np.cross(b-a,c-a);ar=np.linalg.norm(n,axis=1)/2;n/=np.maximum(2*ar,1e-9)[:,None]
    k=np.maximum(1,np.ceil(ar/0.06)).astype(int);r=np.repeat(np.arange(len(a)),k);rng=np.random.default_rng(1);u=rng.random(len(r));v=rng.random(len(r));q=u+v>1;u[q]=1-u[q];v[q]=1-v[q]
    P=a[r]*(1-u-v)[:,None]+b[r]*u[:,None]+c[r]*v[:,None];NN=n[r];T=cKDTree(P)
    g=np.stack(np.meshgrid(*[np.arange(N[i])*H+O[i] for i in range(3)],indexing='ij'),-1).reshape(-1,3)
    d,i=T.query(g,k=5,workers=4,distance_upper_bound=40);i=np.minimum(i,len(P)-1);s=((g[:,None]-P[i])*NN[i]).sum(-1).mean(1);D=np.where((s<0)&(d[:,0]<39),-1,1)*np.minimum(d[:,0],40);D=D.reshape(N).astype(np.float32);np.save(f,D);return D
D0=grid();D=gaussian_filter(D0,1.3)
def samp(G,p,order=1):return map_coordinates(G,((p-O)/H).T,order=order,mode='nearest')
GX=np.stack(np.gradient(D),0)/H
def sdf(p):return samp(D,p)
def grad(p):g=np.stack([samp(GX[i],p) for i in range(3)],-1);return g/np.maximum(np.linalg.norm(g,axis=1),1e-6)[:,None]
XG=np.stack(np.meshgrid(*[np.arange(N[i])*H+O[i] for i in range(3)],indexing='ij'),-1).astype(np.float32)
def skirtgrid(y0,flare=.04):
    # below y0 the shape hangs straight down from the hips instead of following the legs
    j=int(round((y0-O[1])/H));G=D.copy()
    for k in range(j):
        G[:,k]=np.minimum(gaussian_filter(np.minimum(D[:,j],D[:,max(0,j-6)]),1.5),D[:,k])-(y0-(O[1]+k*H))*flare
    return gaussian_filter(G,(0,1.5,0))
def iso(field,h=1.25):
    V,F,_,_=marching_cubes(field,0,spacing=(H,H,H));V=V+O
    V,F=V.astype(float),F[:,::-1].astype(np.int64)
    a,b,c=V[F[0]];V,F=weld(V,F);V=smooth(V,F,6,.5);V,F=gt.remesh_botsch(V,F.astype(np.int32),i=8,h=h,project=True)
    n=vn(V,F);g=np.stack([samp(q,V) for q in np.gradient(field)],-1)
    if (n*g).sum()<0:F=F[:,::-1]
    return V,F.astype(np.int64)
def weld(V,F):
    k=np.round(V*1e3).astype(np.int64);_,ix,inv=np.unique(k,axis=0,return_index=True,return_inverse=True);F=inv.ravel()[F];F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])];return V[ix],F
def compact(V,F,*A):
    u,inv=np.unique(F,return_inverse=True);return (V[u],inv.reshape(-1,3))+tuple(a[u] for a in A)
def big(V,F,mn=60):
    n=len(V);A=sp.coo_matrix((np.ones(len(F)*2),(np.r_[F[:,0],F[:,1]],np.r_[F[:,1],F[:,2]])),(n,n));from scipy.sparse.csgraph import connected_components as cc
    _,l=cc(A,False);c=np.bincount(l[F[:,0]]);return F[c[l[F[:,0]]]>mn]
def edges(F):
    e=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1);u,c=np.unique(e,axis=0,return_counts=True);return u,c
def lap(n,F):
    e,_=edges(F);A=sp.coo_matrix((np.ones(2*len(e)),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(n,n)).tocsr();d=np.maximum(np.asarray(A.sum(1)).ravel(),1);return sp.diags(1/d)@A
def smooth(V,F,it,k,fixb=False):
    L=lap(len(V),F);m=np.ones((len(V),1))
    if fixb:e,c=edges(F);m[np.unique(e[c==1])]=0
    for _ in range(it):V=V+(L@V-V)*k*m
    return V
def vn(V,F):
    n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);o=np.zeros_like(V)
    for i in range(3):
        for a in range(3):o[:,a]+=np.bincount(F[:,i],n[:,a],len(V))
    return o/np.maximum(np.linalg.norm(o,axis=1),1e-9)[:,None]
def clip(F,f,*A,snap=.18):
    """cut a mesh along f=0, keep f>0. A = per-vertex arrays"""
    e,_=edges(F);f=f.astype(float).copy();a,b=e[:,0],e[:,1];x=f[a]*f[b]<0;t=np.where(x,f[a]/np.where(x,f[a]-f[b],1),.5)
    # points close to the line are moved onto it, so the edge is straight and there are no needle-thin triangles
    A=[v.astype(float).copy() for v in A];O_=[v.copy() for v in A];best=np.full(len(f),9.)
    for p,q,tt in((a,b,t),(b,a,1-t)):
        for i in np.flatnonzero(x&(tt<snap)):
            u=p[i]
            if tt[i]<best[u]:
                best[u]=tt[i]
                for v,o_ in zip(A,O_):v[u]=o_[u]+(o_[q[i]]-o_[u])*tt[i]
    f[best<9]=0
    x=f[a]*f[b]<0;e=e[x];a,b=e[:,0],e[:,1];t=f[a]/(f[a]-f[b]);n=len(f);idx={(int(p),int(q)):n+i for i,(p,q) in enumerate(e)}
    A=[np.concatenate([v,v[a]+(v[b]-v[a])*(t if v.ndim==1 else t[:,None])]) for v in A]
    out=[]
    s=np.sign(f)
    keep=(s[F]>=0).all(1)&(s[F]>0).any(1);drop=(s[F]<=0).all(1);out=[F[keep]];ex=[]
    for T in F[~keep&~drop]:
        poly=[]
        for i in range(3):
            p,q=int(T[i]),int(T[(i+1)%3])
            if s[p]>=0:poly.append(p)
            if s[p]*s[q]<0:poly.append(idx[(min(p,q),max(p,q))])
        for i in range(1,len(poly)-1):ex.append((poly[0],poly[i],poly[i+1]))
    if ex:out.append(np.array(ex))
    F=np.concatenate(out);r=compact(A[0],F,*A[1:]);return r
def adir(p):
    """direction along the limb, blended: arms or straight down"""
    s=np.sign(p[:,0]);ax=abs(p[:,0]);up=np.array([.867,-.497,0]);lo=np.array([.866,-.5,0]);k=ss(16,24,ax)*ss(105,115,p[:,1]);a=np.stack([s*.867,np.full(len(p),-.497),0*s],1);v=a*k[:,None]+np.array([0,-1.,0])*(1-k)[:,None];return v/np.linalg.norm(v,axis=1)[:,None],k
def sim(V,F,ax,cr,th,pin=None,post=None,steps=260,inner=12,grav=.005,bend=.08,noise=.25,seed=0,grid=None,fr=.35):
    """settle the cloth. ax, cr: extra length along and across the limb; th: least distance from the skin"""
    n=len(V);e,c=edges(F);T=np.sort(F,1)
    # bending: the two points opposite each inner edge
    E3=np.concatenate([np.c_[np.sort(F[:,[i,(i+1)%3]],1),F[:,(i+2)%3]] for i in range(3)]);o=np.lexsort((E3[:,1],E3[:,0]));E3=E3[o];m=(E3[1:,:2]==E3[:-1,:2]).all(1);bp=np.c_[E3[:-1][m][:,2],E3[1:][m][:,2]]
    d=V[e[:,0]]-V[e[:,1]];mid=(V[e[:,0]]+V[e[:,1]])/2;A,_=adir(mid);L=np.linalg.norm(d,axis=1);ea=abs((d*A).sum(1))/L
    ev=lambda f,p:f(p) if callable(f) else np.full(len(p),float(f))
    sa,sc=ev(ax,mid),ev(cr,mid);R=L*np.sqrt((sa*ea)**2+sc**2*(1-ea**2));Rb=np.linalg.norm(V[bp[:,0]]-V[bp[:,1]],axis=1)
    def build(E):
        k=len(E);return sp.coo_matrix((np.r_[np.ones(k),-np.ones(k)],(np.r_[np.arange(k),np.arange(k)],np.r_[E[:,0],E[:,1]])),(k,n)).tocsr()
    M=build(e);MT=M.T.tocsr();val=1/np.maximum(np.bincount(e.ravel(),minlength=n),1)[:,None];Mb=build(bp);MbT=Mb.T.tocsr();vb=1/np.maximum(np.bincount(bp.ravel(),minlength=n),1)[:,None]
    rng=np.random.default_rng(seed);X=V+vn(V,F)*(smooth(rng.normal(size=(n,1)),F,6,.6)*4*noise);P=X.copy();w=np.ones((n,1)) if pin is None else 1-pin[:,None];TH=ev(th,V)
    G=D if grid is None else grid;Gg=np.stack(np.gradient(G),0)/H
    for s in range(steps):
        vel=(X-P)*.94;P=X.copy();X=X+w*(vel+np.array([0,-grav,0]))
        for q in range(inner):
            dd=M@X;l=np.linalg.norm(dd,axis=1);X=X-w*(MT@(dd*(.5*(l-R)/np.maximum(l,1e-6))[:,None]))*val*1.6
            if q%2==0:dd=Mb@X;l=np.linalg.norm(dd,axis=1);X=X-w*(MbT@(dd*(.5*bend*np.minimum(l-Rb,0)/np.maximum(l,1e-6))[:,None]))*vb
        f=samp(G,X);k=f<TH
        if k.any():
            g=np.stack([samp(Gg[i],X[k]) for i in range(3)],-1);g/=np.maximum(np.linalg.norm(g,axis=1),1e-6)[:,None];X[k]+=g*(TH[k]-f[k])[:,None]*w[k];mv=X[k]-P[k];tn=mv-g*(mv*g).sum(1)[:,None];X[k]-=tn*fr*w[k]
        if post:X=post(X,V)
    return smooth(X,F,1,.35,True)
def weights(V,F,it=14,legs=False):
    T=cKDTree(BV);d,i=T.query(V,k=6,workers=4)
    if legs:# each trouser leg follows its own leg only
        for s in(1,-1):
            m=(V[:,0]*s>0)&(V[:,1]<78);j=np.flatnonzero((BV[:,0]*s>0)&(BV[:,1]<100))
            if m.any():d[m],q=cKDTree(BV[j]).query(V[m],k=6);i[m]=j[q]
    w=1/(d+.25)**2;w/=w.sum(1)[:,None];nb=102;W=np.zeros((len(V),nb))
    for k in range(6):
        for j in range(4):np.add.at(W,(np.arange(len(V)),BSI[i[:,k],j]),w[:,k]*BSW[i[:,k],j])
    # fingers, toes and the head never move cloth
    names=B['bones'][:102];L=lap(len(V),F);
    for _ in range(it):W=W+(L@W-W)*.6
    ix=np.argsort(-W,1)[:,:4];v=np.take_along_axis(W,ix,1);return ix,v/v.sum(1)[:,None]
def ao(V,F):
    """darker in the folds: how far a point lies below the smoothed cloth"""
    n=vn(V,F);o=np.zeros(len(V))
    for it,k in((4,1.0),(14,.7)):S=smooth(V,F,it,.6,True);o+=k*((V-S)*n).sum(1)
    return np.clip(.86+o*.55,.45,1.)
