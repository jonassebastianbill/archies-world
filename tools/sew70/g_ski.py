from garm import *
P=[];Y=XG[...,1];AX=abs(XG[...,0])
q=np.where((AX>17)&(Y>105),abs(((AX-30)/5.2)%1-.5)*2,abs(((Y-119)/5.2)%1-.5)*2) # 1 on the seams
puff=np.sqrt(np.clip(1-q**2,0,1))
end=np.minimum(ss(92,97,Y),1-ss(53,56.5,AX)*(Y>105))
V,F=region(D-(1.9+(.5+1.1*puff)*end)+.6*ss(156,161,Y)*(AX<14),lambda p:mn(p[:,1]-93,57-abs(p[:,0]),lim(p)+4.4-p[:,1]),1.15)
pin=np.maximum(np.maximum(ss(96,93.5,V[:,1]),ss(55,56.8,abs(V[:,0]))),ss(154,158,V[:,1]))
X=sim(V,F,lambda p:1.02+.09*ss(20,28,abs(p[:,0])),1.03,1.2,pin,None,bend=.12,noise=.35,steps=110)
S=shell(V,F,X);b,c=split(S,lambda p:lim(p)-1.6-p[:,1]);sl,to=split(b,arm_f);P+=[(0,to),(1,sl),(5,c),(5,hem(S,only=V[:,1]>150,back=3.,depth=.9))]
V,F=region(D-1.25,lambda p:mn(abs(p[:,0])-55.8,61.4-abs(p[:,0])),1.3);R=shell(V,F,V);P+=[(12,R),(12,hem(R,back=.8))]
P+=[(10,q) for q in overlay(S,lambda p:mn(p[:,1]-94.2,98-p[:,1]),.3,flat=8)]
P+=[(11,q) for q in overlay(S,lambda p:np.where(fr(p),np.minimum(mn(2.6-abs(p[:,0]),p[:,1]-94,98.2-p[:,1]),-mn(1.8-abs(p[:,0]),p[:,1]-94.9,97.3-p[:,1])),-9),.6,flat=3)]
P+=[(6,q) for q in overlay(S,lambda p:np.where(fr(p),mn(abs(p[:,0])-6.5,14.5-abs(p[:,0]),128-p[:,1],p[:,1]-124.8),-9),.3,flat=3)]
trousers(P,top=104,tuck=2.2,hemy=21,flare=1.7,o=2.0,crease=0,axl=1.06,crl=1.03,h=1.35);write('ski',P)
