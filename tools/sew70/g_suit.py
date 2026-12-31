from garm import *
t0=time.time();P=[]
yv=112.;vw=lambda y:np.maximum(0,(y-yv))*.2  # half width of the opening
fr=lambda p:p[:,2]>-7.5
def jopen(p): # <0 inside the front opening
    ax=abs(p[:,0]);y=p[:,1];a=ax-vw(y);b=ax-(np.clip((97-y)/9,0,1)**1.5*9.5);f=np.where(y>yv,a,np.where(y<97,b,9.));return np.where(fr(p),f,np.where(y>140,9,9.))
neck=lambda p:158.2-ss(-12,-6,p[:,2])*.8-p[:,1]
G=skirtgrid(97,.02);off=np.where(XG[...,1]>97,2.0,2.3)
Va,F=region(G-off,lambda p:np.minimum(np.minimum(p[:,1]-88,60.2-abs(p[:,0])),np.minimum(neck(p),jopen(p))),1.2)
hang=abs(Va[:,0])
pin=np.maximum(ss(149,152,Va[:,1]),ss(56.5,59.,abs(Va[:,0])))
axl=lambda p:1.02+.24*ss(20,30,abs(p[:,0]));cr=lambda p:1.035+.07*ss(18,30,abs(p[:,0]))
def post(X,V):
    k=abs(V[:,0])>50;X[k,0]=np.sign(X[k,0])*np.minimum(abs(X[k,0]),60.4+.0*X[k,0]);return X
X=sim(Va,F,axl,cr,lambda p:1.55+.4*ss(100,92,p[:,1]),pin,post,grid=G,steps=200)
S=shell(Va,F,X);print('jacket',len(Va),time.time()-t0)
sl,to=split(S,arm_f);P+=[(0,to),(1,sl)];P.append((0,hem(S)))
# lapels, collar, pockets
def lapel(p):
    ax=abs(p[:,0]);y=p[:,1];o=np.interp(y,[112,120,136,145.6],[.3,5.4,11.6,13.4]);return np.where(fr(p),np.minimum(np.minimum(o-ax,ax-vw(y)-.02),np.minimum(y-112.4,145.2-y+(ax-9)*.12)),-9)
def coll(p):
    ax=abs(p[:,0]);y=p[:,1];q=np.hypot(p[:,0],p[:,2]+10.3)
    return np.minimum(np.minimum(13.3-q,np.where(fr(p),ax-vw(y)-.02,9)),np.where(p[:,2]>-10,y-145.7-(ax-9)*.42,y-151.6))
P+=[(6,q) for q in overlay(S,lapel,lambda p:.45+.25*ss(0,4,abs(p[:,0])-vw(p[:,1])),flat=6)]
P+=[(6,q) for q in overlay(S,coll,.75,flat=6)]
fl=lambda p:np.where(fr(p),np.minimum(np.minimum(abs(p[:,0])-8.2,15.6-abs(p[:,0])),np.minimum(99.5+(abs(p[:,0])-8)*.12-p[:,1],p[:,1]-94.8-(abs(p[:,0])-8)*.12)),-9)
P+=[(0,q) for q in overlay(S,fl,.38,flat=3)]
bp=lambda p:np.where(fr(p),np.minimum(np.minimum(p[:,0]-6.8,15.2-p[:,0]),np.minimum(131.6+p[:,0]*.09-p[:,1],p[:,1]-129.6-p[:,0]*.09)),-9)
P+=[(0,q) for q in overlay(S,bp,.25,flat=2)]
for y in(110.6,100.4):P.append((9,button(S,(0.6,y),r=1.0,h=.4)))
c0=np.array([57.2,130.,0]);
for sg in(1,-1):
    k=(R:=S[2])[:,0]*sg>50;z=R[k][:,2].min()
    for j in range(3):
        x=57.6-j*1.7;near=R[k][np.argmin(abs(R[k][:,0]*sg-x)+abs(R[k][:,2]-z-1.5)*1.)];P.append((9,button(S,near,axis=1,r=.62,h=.3)))
# shirt front, collar and tie
lim=lambda p:156.7+np.clip(-4.5-p[:,2],0,12)*.36
# (a whole shirt: under the jacket it goes round his back and down inside the trousers, so nothing is empty when the jacket
# flies up. Where the jacket covers it, it lies a little under his skin, which is not drawn there, so it never comes out through the jacket)
round_=lambda p:np.minimum(np.minimum(p[:,1]-95.5,123.-p[:,1]),17.2-abs(p[:,0])+9*ss(128,118,p[:,1]))
Vs,Fs=region(D-(1.0-1.9*np.maximum(ss(112.5,107,XG[...,1]),np.where(XG[...,2]>-10,ss(3,6,abs(XG[...,0])-vw(XG[...,1])),1)*ss(135,126,XG[...,1]))),lambda p:np.maximum(round_(p),np.minimum(np.minimum(p[:,1]-109.5,np.where(p[:,2]>-10,np.minimum(14.5,vw(p[:,1])+3.2)-abs(p[:,0]),13-abs(p[:,0]))-4.*ss(149,154,p[:,1])),np.minimum(lim(p)-p[:,1],np.where(p[:,2]<-9,p[:,1]-148,9.)))),1.3)
Ss=shell(Vs,Fs,smooth(Vs,Fs,10,.6,True));P.append((7,Ss))
def sc(p):
    ax=abs(p[:,0]);y=p[:,1];z=p[:,2];k=ss(-4.5,-8,z);lo=(149.6+abs(ax-6)*.5)*(1-k)+(lim(p)-4.3)*k;return np.minimum(y-lo,np.where(z>-7,ax-.5-(156.8-y)*.42,9))
P+=[(7,q) for q in overlay(Ss,sc,lambda p:.4+.7*np.clip((lim(p)-p[:,1])/6,0,1),flat=4)]
tw=lambda y:np.interp(y,[104,118,152,152.5,156.5],[4.4,3.9,1.75,1.5,2.3])
P+=[(8,q) for q in overlay(Ss,lambda p:np.where(p[:,2]>-7,np.minimum(tw(p[:,1])-abs(p[:,0]),np.minimum(152.9-p[:,1],p[:,1]-112.4)),-9),lambda p:.35+.5*np.sqrt(np.clip(1-(p[:,0]/tw(p[:,1]))**2,0,1)),flat=8)]
P+=[(8,q) for q in overlay(Ss,lambda p:np.where(p[:,2]>-7,np.minimum(tw(p[:,1])-abs(p[:,0]),np.minimum(p[:,1]-152.5,156.6-p[:,1])),-9),lambda p:.7+.9*np.sqrt(np.clip(1-(p[:,0]/tw(p[:,1]))**2,0,1)),flat=5)]
# cuffs of the shirt
Vc,Fc=region(D-.75,lambda p:np.minimum(abs(p[:,0])-55,62.-abs(p[:,0])),1.3);Sc=shell(Vc,Fc,Vc);P+=[(7,Sc),(7,hem(Sc,back=.8))]
T=trousers(P,top=101.4,axl=1.045);waistband(P,T,belt=False,pockets=False);write('suit',P,4.2,(2,14))
