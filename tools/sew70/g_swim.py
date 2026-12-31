from garm import *
P=[];Y=XG[...,1];V,F=region(D-(.95+.7*ss(99,94,Y)+1.6*ss(82,68,Y)*ss(6,11,abs(XG[...,0]))),lambda p:mn(p[:,1]-68,102-p[:,1],30-abs(p[:,0])),1.05)
X=sim(V,F,lambda p:1.03,lambda p:1.09,.5,ss(97.5,99,V[:,1]),None,bend=.03,noise=.4,steps=200);S=shell(V,F,X,True);P+=[(2,S),(2,hem(S,back=2.))]
t=np.linspace(0,1,14)
for path in ([(-.9-.9*k,99-7.5*k-.6*np.sin(3*k)) for k in t],[(.8+1.3*k+.3*np.sin(6*k),99-6*k) for k in t],[(-.2-1.8*np.sin(np.pi*k),99+.2-1.1*np.sin(2*np.pi*k)) for k in t],[(.2+1.8*np.sin(np.pi*k),99+.2-1.1*np.sin(2*np.pi*k)) for k in t],[(-.45+.9*k,99.1) for k in t]):P.append((14,cord(S,path,.26)))
write('swim',P,3.6)
