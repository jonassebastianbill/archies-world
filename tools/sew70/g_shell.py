from garm import *
P=[];Y=XG[...,1];AX=abs(XG[...,0])
end=np.minimum(ss(92,98,Y),1-ss(52,57,AX)*(Y>105))
def keep(p):ax=abs(p[:,0]);y=p[:,1];return mn(y-92,57.6-ax,lim(p)+4.2-y)
V,F=region(D-(1.35+1.6*end)+ .9*ss(154,158,Y)*(AX<14),keep,1.15)
pin=np.maximum(np.maximum(ss(94.5,92.5,V[:,1]),ss(55.5,57.3,abs(V[:,0]))),ss(153.5,157,V[:,1]))
X=sim(V,F,lambda p:1.06+.2*ss(20,28,abs(p[:,0]))+.10*ss(125,108,p[:,1])*(abs(p[:,0])<20),lambda p:1.10,1.0,pin,None,bend=.02,noise=.45,steps=230)
S=shell(V,F,X);b,c=split(S,lambda p:lim(p)-1.2-p[:,1]);sl,to=split(b,arm_f);P+=[(0,to),(1,sl),(5,c),(5,hem(S,only=V[:,1]>150,back=1.8,depth=.9))]
for f,off in((lambda p:mn(p[:,1]-88.6,93.2-p[:,1],25-abs(p[:,0])),1.75),(lambda p:mn(abs(p[:,0])-56.6,61.2-abs(p[:,0])),1.0)):
    V,F=region(D-off,f,1.3);R=shell(V,F,V);P+=[(12,R),(12,hem(R,back=.8))]
P+=[(11,q) for q in overlay(S,lambda p:np.where(fr(p)&(p[:,1]>140),mn(.62-abs(p[:,0]),p[:,1]-149.8,153.2-p[:,1]),-9),.75,flat=2)]
trousers(P,top=103,tuck=1.7,hemy=23.2,flare=2.4,o=1.7,crease=0,axl=1.13,crl=1.08,elastic=1,h=1.25);write('shell',P,4.2,(2,))
