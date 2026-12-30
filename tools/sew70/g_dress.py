from garm import *
P=[]
def keep(p):
    ax=abs(p[:,0]);y=p[:,1];body=mn((139.5+.055*ax*ax if False else 139.5+np.clip(ax-3,0,9)*.55)-y,9);strap=mn(2.3-abs(ax-9.6),170-y);u=np.where(p[:,2]>-9,np.maximum(body,strap),np.maximum(142-y,strap));return mn(y-97,u,np.where(y>112,17.3-np.clip(y-128,0,99)*.17,30)-ax)
V,F=region(D-1.0,keep,1.1);X=sim(V,F,1.02,1.01,.55,np.maximum(ss(100,98,V[:,1]),ss(150,154,V[:,1])),None,bend=.05,noise=.25,steps=120);S=shell(V,F,X);P+=[(0,S),(0,hem(S,depth=.25))]
# the skirt: cloth gathered to the waist, falling in its own folds
j=99;m=D[:,j]<1.0;nu,nv=210,42;an=np.arange(nu)/nu*2*np.pi;c=np.array([0,-5.5]);rad=np.array([next(r for r in np.arange(5,40,.1) if samp(D,np.array([[np.sin(a)*r,99.,c[1]+np.cos(a)*r]]))[0]>1.15) for a in an]);rad=np.convolve(np.r_[rad[-6:],rad,rad[:6]],np.ones(13)/13,'valid')
rng=np.random.default_rng(4);ph=np.cumsum(.7+.6*rng.random(nu));ph=ph/ph[-1]*2*np.pi*13
VV=[]
for k in range(nv):
    t=k/(nv-1);r=rad+2.5*ss(0,.25,t)+t*9.5+np.cos(ph)*(.12+2.6*t**.8);VV.append(np.c_[np.sin(an)*r,np.full(nu,99.6-t*43),c[1]+np.cos(an)*r])
V=np.concatenate(VV);a=(np.arange(nv-1)[:,None]*nu+np.arange(nu)).ravel();b=(np.arange(nv-1)[:,None]*nu+(np.arange(nu)+1)%nu).ravel();F=np.concatenate([np.c_[a,a+nu,b],np.c_[b,a+nu,b+nu]])
if (vn(V,F)*np.c_[V[:,0],0*V[:,0],V[:,2]+5.5]).sum()<0:F=F[:,::-1]
G=skirtgrid(96,.0);X=sim(V,F,1.0,1.0,1.0,ss(98.4,99.2,V[:,1]),None,grid=D,grav=.02,bend=.15,noise=.5,steps=260)
import garm
ix,w=weights(V,F,60);ed=np.minimum(V[:,1]-V[:,1].min(),5);T=(X,F,V,ix,w,ed,ao(X,F),vn(X,F),V.copy());P+=[(3,T),(3,hem(T,only=V[:,1]<70,back=2))]
P+=[(6,q) for q in overlay(S,lambda p:100.6-p[:,1],.35,flat=3)]
write('dress',P)
