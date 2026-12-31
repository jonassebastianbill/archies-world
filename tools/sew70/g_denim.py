from garm import *
P=[];op=lambda y:5.2+.035*(y-95)
tee=lambda p:mn(p[:,1]-100.2,155.6+np.clip(-4.5-p[:,2],0,12)*.3-p[:,1],np.where(fr(p),op(p[:,1])+4-abs(p[:,0]),mn(p[:,1]-147,14-abs(p[:,0]))))
V,F=region(D-(1.05-.5*ss(104,100.5,XG[...,1])),tee,1.25);X=sim(V,F,lambda p:1.03+.05*ss(120,108,p[:,1]),1.03,lambda p:.6-.2*ss(104,100.5,p[:,1]),np.maximum(ss(101.4,100.4,V[:,1]),np.maximum(ss(152,154,V[:,1]),ss(2.5,4,abs(V[:,0])-op(V[:,1])))),lambda X,V:np.c_[X[:,0],np.where(V[:,1]>101.6,np.maximum(X[:,1],101.7),X[:,1]),X[:,2]],bend=.04,noise=.3,steps=150);T=shell(V,F,X);P.append((7,T))
P+=[(7,q) for q in overlay(T,lambda p:p[:,1]-(155.6+np.clip(-4.5-p[:,2],0,12)*.3-2.0),.14)]
def keep(p):ax=abs(p[:,0]);y=p[:,1];return mn(y-93.5,59.8-ax,lim(p)+.6-y,np.where(fr(p),ax-op(y),9))
V,F=region(D-(2.3+.5*ss(108,102,XG[...,1])),keep,1.2)
def post(X,V):k=abs(V[:,0])>50;X[k,0]=np.sign(X[k,0])*np.minimum(abs(X[k,0]),60.);return X
X=sim(V,F,lambda p:1.03+.17*ss(20,30,abs(p[:,0]))+.05*ss(120,108,p[:,1])*(abs(p[:,0])<20),lambda p:1.03+.04*ss(20,30,abs(p[:,0])),lambda p:1.6+1.0*ss(110,103,p[:,1]),np.maximum(np.maximum(ss(98,95,V[:,1]),ss(56.,58.5,abs(V[:,0]))),ss(153,156,V[:,1])),post,bend=.12,noise=.3,steps=200)
S=shell(V,F,X);sl,to=split(S,arm_f);P+=[(0,to),(1,sl),(0,hem(S))]
P+=[(6,q) for q in overlay(S,lambda p:97.6-p[:,1],.3,flat=3)];cuff(P,S,6,54.,.35)
turncollar(P,S,6,op,rmax=12.,pt=11.4,low=146.5,depth=5.,lift=1.1,slope=.2,L=lambda p:lim(p)+.2)
# front edge band and pocket flaps
P+=[(6,q) for q in overlay(S,lambda p:np.where(fr(p),mn(op(p[:,1])+2.6-abs(p[:,0]),149-p[:,1],p[:,1]-97.4),-9),.2,flat=2)]
P+=[(6,q) for q in overlay(S,lambda p:np.where(fr(p),mn(abs(p[:,0])-8.6,15.8-abs(p[:,0]),137.6-p[:,1],p[:,1]-131.4-abs(abs(p[:,0])-12.2)*.55),-9),.32,flat=3)]
for sg in(1,-1):
    P.append((9,button(S,(sg*12.2,133.),r=.7,h=.6)))
    R=S[2];k=R[:,0]*sg>54;q=R[k];P.append((9,button(S,q[np.argmin(abs(q[:,0]*sg-57)*2+abs(q[:,2]+8)+(q[:,1]))],axis=1,r=.65,h=.65)))
for y in(144,135,126,117,108):P.append((9,button(S,(op(y)+1.3,y),r=.7,h=.5)))
P.append((9,button(S,(op(95.6)+1.3,95.6),r=.7,h=.6)))
T=trousers(P,top=101.4,hemy=20,flare=2.3,o=1.25,crease=0,axl=1.10,crl=1.03,h=1.3);waistband(P,T);write('denim',P,4.2,(2,7,10,11,14,15))
