from garm import *
P=[];V0=lambda y:np.clip((y-136)*.40,0,6.3)
def keep(p):
    ax=abs(p[:,0]);y=p[:,1];return mn(y-100.2,60-ax,lim(p)+.4-y,np.where(fr(p)&(y>134),ax-V0(y),np.where(fr(p),9.+136-y,9)))
fld=D-(1.75-1.2*ss(104.5,100.5,XG[...,1]))
V,F=region(fld,keep,1.2);pin=np.maximum(ss(56.,58.5,abs(V[:,0])),ss(101.4,100.4,V[:,1]));pin=np.maximum(pin,ss(153,156,V[:,1]))
def post(X,V):X[:,1]=np.where(V[:,1]>101.6,np.maximum(X[:,1],101.7),X[:,1]);k=abs(V[:,0])>50;X[k,0]=np.sign(X[k,0])*np.minimum(abs(X[k,0]),60.2);return X
X=sim(V,F,lambda p:1.02+.2*ss(20,30,abs(p[:,0]))+.09*ss(122,110,p[:,1])*(abs(p[:,0])<20),lambda p:1.05+.03*ss(20,30,abs(p[:,0])),lambda p:.85-.4*ss(104,100.5,p[:,1]),pin,post,bend=.04,noise=.35,steps=220)
S=shell(V,F,X);sl,to=split(S,arm_f);P+=[(0,to),(1,sl),(0,hem(S,only=(V[:,1]>102)))]
P+=[(6,q) for q in overlay(S,lambda p:np.where(fr(p),mn(1.75-abs(p[:,0]-.0),135.6-p[:,1]),-9),.16,flat=2)]
for y in(131.,122.,113.,104.):P.append((9,button(S,(0,y),r=.62,h=.3)))
turncollar(P,S,6,V0,pt=10.2,low=145.5,depth=4.4,lift=.9,slope=.25)
P+=[(6,q) for q in overlay(S,lambda p:np.where(fr(p),mn(p[:,0]-6.6,14.2-p[:,0],132.5-p[:,1],p[:,1]-121.5-abs(p[:,0]-10.4)*.35),-9),.14,flat=3)]
cuff(P,S,6,53.6,.35);R=S[2]
for sg in(1,-1):
    k=R[:,0]*sg>54;q=R[k];P.append((9,button(S,q[np.argmin(abs(q[:,0]*sg-57)*2+abs(q[:,2]+8)+(q[:,1]))],axis=1,r=.55,h=.62)))
T=trousers(P,top=101.4,hemy=20,flare=2.3,o=1.25,crease=0,axl=1.10,crl=1.03,h=1.3);waistband(P,T);write('disco',P,4.2,(0,2,6,9,10,11,14,15))
