from garm import *
P=[];Y=XG[...,1];AX=abs(XG[...,0]);CL=125.# he closes it well above the belly: the fronts cross here, under the breastbone
vw=lambda y:np.maximum(0,y-CL)*.22
eL=lambda y:np.where(y<CL,-5.2*np.clip((CL-y)/(CL-103.2),0,1),vw(y))# the edge of the left front, which lies on top
G=skirtgrid(98,.012)
def keep(p):ax=abs(p[:,0]);y=p[:,1];return mn(y-58,55.5-ax,lim(p)-.2-y,np.where(fr(p)&(y>CL),ax-vw(y),9))
V,F=region(G-2.1-.5*ss(100,90,Y)-(.7*ss(18,32,AX)-1.55*ss(34,50,AX))*(Y>105),keep,1.3)
def post(X,V):k=abs(V[:,0])>46;X[k,0]=np.sign(X[k,0])*np.minimum(abs(X[k,0]),58.5);return X
pin=np.maximum(ss(152,155.5,V[:,1]),(ss(100,101.5,V[:,1])*ss(107,105,V[:,1]))*(abs(V[:,0])<20))
def th(p):return 1.35-.35*np.exp(-((p[:,1]-103)/3)**2)
X=sim(V,F,lambda p:1.02+.02*ss(20,30,abs(p[:,0]))+.05*ss(122,108,p[:,1])*(abs(p[:,0])<20),lambda p:1.03+.04*ss(20,30,abs(p[:,0]))-.07*ss(36,48,abs(p[:,0]))+.035*ss(100,70,p[:,1]),th,pin,post,grid=np.minimum(G,D),bend=.12,noise=.45,steps=230,grav=.008)
S=shell(V,F,X);sl,to=split(S,arm_f);P+=[(0,to),(1,sl),(0,hem(S,depth=.55,back=3.))]
# the left front lies over the right
P+=[(0,q) for q in overlay(S,lambda p:np.where(fr(p),mn(p[:,0]-eL(p[:,1]),15.5-p[:,0],CL+1.5-p[:,1],99),-9),lambda p:.12+.5*ss(14,5,p[:,0]))]
def shawl(p):
    ax=abs(p[:,0]);y=p[:,1];z=p[:,2];q=np.hypot(ax,z+10.3);w=np.interp(y,[104,112,130,146,156],[2.2,5.2,7.2,7.4,6.6]);x=p[:,0];e=eL(y);f=np.maximum(mn(x-e-.02,e+w-x,y-103.4),mn(np.minimum(e,-vw(y))-.25-x,x+vw(y)+w,y-103.4));b=mn(12.6-q,y-152.4);return np.where(z>-9,np.maximum(f,np.where(y>150,mn(13.6-q,ax-vw(y)-.02),-9)),b)
P+=[(6,q) for q in overlay(S,shawl,lambda p:.75+.4*ss(CL+8,CL,p[:,1])*(p[:,0]>eL(p[:,1])-.1),flat=5)]
P+=[(6,q) for q in overlay(S,lambda p:abs(p[:,0])-48.6,.55,flat=3)]
P+=[(13,q) for q in overlay(S,lambda p:np.where(fr(p),mn(abs(p[:,0])-6.4,16.4-abs(p[:,0]),93.5-p[:,1],p[:,1]-78),-9),.75,flat=2)]
# the belt, its knot and the two ends
P+=[(14,q) for q in overlay(S,lambda p:mn(p[:,1]-100.6,106.2-p[:,1],30-abs(p[:,0])),lambda p:.75+.35*np.sqrt(np.clip(1-((p[:,1]-103.4)/2.9)**2,0,1)),flat=5)]
for x0,s,y1 in((1.0,.16,75.5),(-1.2,-.10,80.5)):P+=[(14,q) for q in overlay(S,lambda p:np.where(fr(p),mn(1.7-abs(p[:,0]-x0-s*(103-p[:,1])-.4*np.sin(p[:,1]*.25)),p[:,1]-y1,103.5-p[:,1]),-9),1.35 if x0>0 else 1.05,flat=6)]
kn=lambda p:1-(p[:,0]/2.7)**2-((p[:,1]-103)/3.5)**2;P+=[(14,q) for q in overlay(S,lambda p:np.where(fr(p),kn(p)*2,-9),lambda p:1.2+1.5*np.sqrt(np.clip(kn(p),0,1)),flat=6)]
write('robe',P,3.,(0,1,6,13,14),103,lo=86,hi=101)
