# Calcula el espiral del tablero y lo guarda en tablero.json (lo usan el pintor, Blender y el juego)
import math, json, os
AQUI=os.path.dirname(os.path.abspath(__file__))
N=48; R0=11.0; VUELTAS=2.0; PASO=3.02; ANCHO=2.56; EXP=3.8; S=13.5
def pt(t):                       # t en vueltas
    a=math.radians(225+9)+t*2*math.pi
    R=R0-PASO*t
    c,s=math.cos(a),math.sin(a)
    r=R/((abs(c)**EXP+abs(s)**EXP)**(1/EXP))
    return (r*c,r*s)
M=6000
P=[pt(i/M*VUELTAS) for i in range(M+1)]
L=[0]
for i in range(M): L.append(L[-1]+math.dist(P[i],P[i+1]))
total=L[-1]
ini=4.3                          # la salida es más larga: entran 8 fichas
paso=(total-ini)/N
def at(s):
    s=max(0,min(total,s))
    lo,hi=0,M
    while hi-lo>1:
        m=(lo+hi)//2
        if L[m]<=s: lo=m
        else: hi=m
    f=(s-L[lo])/max(1e-9,L[hi]-L[lo])
    x=P[lo][0]+(P[hi][0]-P[lo][0])*f; y=P[lo][1]+(P[hi][1]-P[lo][1])*f
    a=P[max(0,lo-8)]; b=P[min(M,hi+8)]
    d=math.dist(a,b); return x,y,(b[0]-a[0])/d,(b[1]-a[1])/d
celdas=[]
for i in range(N+1):
    s0=0 if i==0 else ini+(i-1)*paso
    s1=ini if i==0 else ini+i*paso
    g=0.05
    izq,der=[],[]
    K=10 if i==0 else 7
    for k in range(K+1):
        x,y,tx,ty=at(s0+g+(s1-s0-2*g)*k/K)
        izq.append((round(x-ty*ANCHO/2,4),round(y+tx*ANCHO/2,4)))   # interior
        der.append((round(x+ty*ANCHO/2,4),round(y-tx*ANCHO/2,4)))   # exterior
    x,y,tx,ty=at((s0+s1)/2)
    h=0.42+1.5*(i/N)
    # centro real de la casilla (en las curvas es una cuña): ahí van el dibujo y las fichas
    Q=der+izq[::-1]; A=cx=cy=0
    for (x0,y0),(x1,y1) in zip(Q,Q[1:]+Q[:1]): w=x0*y1-x1*y0; A+=w; cx+=(x0+x1)*w; cy+=(y0+y1)*w
    cx/=3*A; cy/=3*A
    celdas.append(dict(i=i,x=round(x,4),y=round(y,4),cx=round(cx,4),cy=round(cy,4),h=round(h,4),a=round(math.atan2(ty,tx),4),largo=round(s1-s0,3),poli=der+izq[::-1]))
json.dump(dict(S=S,ancho=ANCHO,n=N,hCentro=2.15,rCentro=3.05,celdas=celdas),open(AQUI+'/../public/assets/tablero.json','w'))
print(total,paso)
