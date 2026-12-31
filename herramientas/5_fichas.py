# Los ocho personajes, con caras apoyadas en la superficie, manos y zapatos de una pieza y oclusión guardada por vértice.
# Uso: python3 5_fichas.py  →  escribe public/assets/fichas.glb (después subir VERSION en base3d.js)
import importlib.util, os, math, random
import bpy, bmesh
import numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
AQ=os.path.dirname(os.path.abspath(__file__)); sp=importlib.util.spec_from_file_location('b3',AQ+'/3_blender.py'); B=importlib.util.module_from_spec(sp); sp.loader.exec_module(B)
col=B.col; mk=B.mk; caja0=B.caja; cil0=B.cil; tubo=B.tubo; tor=B.tor; une=B.une; raiz=B.raiz; Q=math.pi/2
B.K.update(boca='#6b1030',lengua='#ff6b5e'); random.seed(7)
def pesa(o): # caras planas bien planas, cantos suaves
    m=o.modifiers.new('n','WEIGHTED_NORMAL'); m.keep_sharp=True; m.weight=100; bpy.context.view_layer.objects.active=o; bpy.ops.object.modifier_apply(modifier='n'); return o
def caja(*a,**k): return pesa(caja0(*a,**k))
def cil(*a,**k): return pesa(cil0(*a,**k))
def esf(r,loc,c,esc=(1,1,1),rot=(0,0,0),u=28): return B.esf(r,loc,c,esc,rot,u)
def punta(p,r,c): return esf(r,p,c,u=16)
# ---- láminas: dibujos de la cara recortados sobre la superficie real
def lamina(filas,c):
    bm=bmesh.new(); V=[[bm.verts.new(p) for p in f] for f in filas]
    for a,b in zip(V,V[1:]):
        for i in range(len(a)-1):
            q=[a[i],a[i+1],b[i+1],b[i]]
            if len({tuple(round(x,6) for x in v.co) for v in q})>=3:
                try: bm.faces.new(q)
                except ValueError: pass
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.normal_update()
    if sum(f.normal.y*f.calc_area() for f in bm.faces)>0: bmesh.ops.reverse_faces(bm,faces=bm.faces)
    return mk(bm,c)
def disco(cx,cy,cz,a,b,c,dx,dz,rx,rz,sal,color): # óvalo pegado a un elipsoide
    F=[]
    for k in range(4):
        t=k/3; F.append([(lambda u,v:(cx+u,cy-b*math.sqrt(max(0,1-(u/a)**2-(v/c)**2))-sal,cz+v))(dx+rx*t*math.cos(w),dz+rz*t*math.sin(w)) for w in [i*2*math.pi/30 for i in range(31)]])
    return lamina(F,color)
def ojo(s,x,y,z,e):
    a,b,c=.112*e,.06*e,.15*e; g=.021
    return [esf(1,(x,y+.014,z),'tinta',(a+g,b*.82,c+g),u=26),esf(1,(x,y,z),'blanco',(a,b,c),u=30),
        disco(x,y,z,a,b,c,-s*.016*e,-.012*e,.066*e,.092*e,.0025,'tinta'),disco(x,y,z,a,b,c,-s*.016*e+.024*e,.030*e,.026*e,.033*e,.005,'blanco'),disco(x,y,z,a,b,c,-s*.016*e-.024*e,-.055*e,.012*e,.015*e,.005,'blanco')]
def boca(y,z,e,sup,claro=False):
    n=22; W=.158*e
    arr=lambda x:-.034*e*math.cos(x/W*Q); aba=lambda x:-.158*e*math.sqrt(max(0,1-(x/W)**2)) if abs(x)<W else 0
    def capa(x0,x1,t,b,sal,c): 
        X=[x0+(x1-x0)*(.5-.5*math.cos(math.pi*i/n)) for i in range(n+1)]; F=[]
        for k in range(5): F.append([(x,y+sup(x,t(x)+(b(x)-t(x))*k/4)-sal,z+t(x)+(b(x)-t(x))*k/4) for x in X])
        return lamina(F,c)
    g=.017; We=W+g; at=lambda x:-.034*e*math.cos(max(-1,min(1,x/We))*Q)+g; ab=lambda x:-(.158*e+g)*math.sqrt(max(0,1-(x/We)**2))
    o=[capa(-We,We,lambda x:max(at(x)-g*(abs(x)/We)**6,ab(x)),ab,.004,'crema' if claro else 'tinta'),capa(-W,W,arr,lambda x:min(arr(x),aba(x)),.007,'boca')]
    w=.118*e; o.append(capa(-w,w,lambda x:arr(x),lambda x:max(arr(x)-.036*e*math.sqrt(max(0,1-(x/w)**6)),aba(x)),.010,'blanco'))
    w=.088*e; zc=-.142*e; o.append(capa(-w,w,lambda x:max(zc+.062*e*math.sqrt(max(0,1-(x/w)**2)),aba(x)+.012*e),lambda x:min(aba(x)+.012*e,max(zc+.062*e*math.sqrt(max(0,1-(x/w)**2)),aba(x)+.012*e)),.010,'lengua')); return o
# ---- piezas fundidas: varias esferas que terminan siendo una sola forma suave
def funde(esferas,c,vox=.014,suave=6,caras=900):
    bm=bmesh.new()
    for p,r in esferas:
        m=bmesh.new(); bmesh.ops.create_icosphere(m,subdivisions=3,radius=1); r=r if isinstance(r,tuple) else (r,r,r); m.transform(Matrix.Translation(p)@Matrix.Diagonal((*r,1))); t=bpy.data.meshes.new('t'); m.to_mesh(t); m.free(); bm.from_mesh(t); bpy.data.meshes.remove(t)
    o=mk(bm,c); bpy.context.view_layer.objects.active=o
    m=o.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=vox; m.use_smooth_shade=True
    m=o.modifiers.new('s','SMOOTH'); m.factor=.5; m.iterations=suave
    m=o.modifiers.new('d','DECIMATE'); m.ratio=1
    dg=bpy.context.evaluated_depsgraph_get(); n=len(o.evaluated_get(dg).data.polygons); m.ratio=min(1,caras/max(1,n*2))
    dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o); b=bmesh.new(); b.from_mesh(me)
    for l in list(b.loops.layers.float_color): b.loops.layers.float_color.remove(l)
    for l in list(b.verts.layers.float_color): b.verts.layers.float_color.remove(l)
    return mk(b,c)
def cadena(a,b,r0,r1,n=5): return [((a[0]+(b[0]-a[0])*k/(n-1),a[1]+(b[1]-a[1])*k/(n-1),a[2]+(b[2]-a[2])*k/(n-1)),r0+(r1-r0)*k/(n-1)) for k in range(n)]
def brazo(s,x,z,sube):
    up=1 if sube else -1; g=((x+.27)*s,-.05,z+(.12 if sube else -.27)); p=[(x*s,0,z),((x+.17)*s,-.03,z-(.10 if not sube else -.02)),g]
    h=[((g[0],g[1],g[2]+.045*up),(.088,.066,.082))]
    for a in (-.52,0,.52): d=(math.sin(a),0,math.cos(a)*up); h+=cadena((g[0]+d[0]*.05,g[1],g[2]+.06*up+d[2]*.02),(g[0]+d[0]*.125,g[1]-.012,g[2]+.06*up+d[2]*.118),.036,.040)
    h+=cadena((g[0]-.05*s,g[1]-.015,g[2]+.03*up),(g[0]-.128*s,g[1]-.03,g[2]+.062*up),.034,.037)
    return [tubo(p,.044,'tinta'),esf(.058,(x*s,0,z),'tinta',u=18),funde(h,'blanco',.0105,4,850),tor(.05,.024,(g[0],g[1],g[2]-.03*up),'blanco',n=20)]
def pierna(s,x,z0,zap):
    X=x*s; bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=26,v_segments=16,radius=1); bm.transform(Matrix.Translation((X,-.055,.05))@Matrix.Diagonal((.122,.178,.108,1))) # puntera y talón
    for v in bm.verts: 
        if v.co.z<.045: v.co.z=.045
        v.co.z-=max(0,(v.co.y+.0))*.0
    def ovalo(rx,ry,z,h,c,b):
        m=bmesh.new(); bmesh.ops.create_cone(m,cap_ends=True,segments=30,radius1=1,radius2=1,depth=h); m.transform(Matrix.Diagonal((rx,ry,1,1))); B.bis(m,b); B.xf(m,(X,-.055,z)); return pesa(mk(m,c))
    return [tubo([(X,0,z0+.05),((x+.03)*s,-.02,z0*.55),(X,0,.12)],.05,'tinta'),mk(bm,zap),tor(.058,.02,(X,0,.158),zap,n=20),ovalo(.13,.188,.034,.044,'crema',.014),ovalo(.152,.21,.007,.014,'tinta',0)]
PLANO=lambda x,z:0
def curva(R,pend=0): return lambda x,z:(R-math.sqrt(max(0,R*R-x*x)))-pend*z
def ficha(i,cuerpo,ox,oy,oz,oe,by,bz,be,bx,hz,px,zap,extra=None,brz=(True,False),sup=PLANO,claro=False):
    r=raiz(f'p{i}'); une(cuerpo,f'p{i}_cuerpo',(0,0,.4),r)
    for k,s in (('I',-1),('D',1)): une(ojo(s,ox*s,oy,oz,oe),f'p{i}_ojo{k}',(ox*s,oy,oz),r)
    une(boca(by,bz,be,sup,claro),f'p{i}_boca',(0,by,bz),r)
    for k,s,u in (('I',-1,brz[1]),('D',1,brz[0])): une(brazo(s,bx,hz,u),f'p{i}_brazo{k}',(bx*s,0,hz),r)
    for k,s in (('I',-1),('D',1)): une(pierna(s,px,.42,zap),f'p{i}_pierna{k}',(px*s,0,.42),r)
    if extra: une(extra[0],f'p{i}_extra',extra[1],r)
    return r
# ---- cuerpos
def torno(perfil,seg,c,fc=None): # perfil [(radio, altura)] girado
    bm=bmesh.new(); A=[[bm.verts.new((r*math.cos(2*math.pi*i/seg),r*math.sin(2*math.pi*i/seg),z)) for i in range(seg)] for r,z in perfil]
    for a,b in zip(A,A[1:]):
        for i in range(seg): bm.faces.new((a[i],a[(i+1)%seg],b[(i+1)%seg],b[i]))
    bm.faces.new(A[0][::-1]); bm.faces.new(A[-1]); bm.normal_update(); return pesa(mk(bm,c,True,fc))
def pop(p,e,c):
    a0=random.uniform(0,6); L=[((p[0],p[1],p[2]),.075*e)]
    for k in range(5): a=a0+k*1.2566; L.append(((p[0]+.075*e*math.cos(a),p[1]+.075*e*math.sin(a),p[2]+.03*e*random.uniform(-1,1)),.062*e*random.uniform(.88,1.14)))
    L.append(((p[0]+.02*e,p[1]-.02*e,p[2]+.07*e),.062*e)); return funde(L,c,.013*e,3,330)
def raya(x,z,h,a,d,inc,c): # paralelogramo de la claqueta
    bm=bmesh.new(); P=[(x-a/2-inc,z-h/2),(x+a/2-inc,z-h/2),(x+a/2+inc,z+h/2),(x-a/2+inc,z+h/2)]; f=bm.faces.new([bm.verts.new((u,-d/2,v)) for u,v in P]); r=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,vec=(0,d,0),verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); B.bis(bm,.008,2); return pesa(mk(bm,c))
def modelar():
    R=[]
    # 0 Popi
    def fc(f):
        c=f.calc_center_median(); return 'crema' if abs(f.normal.z)>.8 else ('tomate' if int((math.atan2(c.y,c.x)+math.pi+math.pi/12)/(2*math.pi)*12)%2 else 'blanco')
    b=[torno([(.285,.4),(.3,.412),(.44,1.1),(.44,1.115)],96,'blanco',fc),tor(.442,.03,(0,0,1.12),'tomate',n=64),esf(1,(0,0,1.12),'crema',(.4,.4,.17))]
    cs=['crema','crema','#ffe9a8']; k=0
    for n,r,z,e in ((11,.335,1.17,1.18),(8,.21,1.27,1.25),(3,.085,1.345,1.3)):
        for a in range(n): w=a*2*math.pi/n+n*.37; b.append(pop((r*math.cos(w),r*math.sin(w),z+random.uniform(-.015,.015)),e,cs[k%3])); k+=1
    R.append(ficha(0,b,.132,-.372,.87,1.03,-.361,.68,.95,.36,.8,.14,'azul',sup=curva(.355,.194)))
    # 1 Doña Claqueta
    lis=lambda z,d:[raya(-.37+k*.247,z,.137,.12,d,.045,'tinta') for k in range(4)]
    b=[caja(.98,.18,.64,(0,0,.74),'tinta',.05),caja(.86,.02,.03,(0,-.09,.985),'crema',.008),caja(.98,.18,.13,(0,0,1.125),'mostaza',.018)]+lis(1.125,.19)
    ex=[caja(.98,.17,.13,(0,0,1.27),'mostaza',.018)]+[raya(-.37+k*.247,1.27,.137,.12,.18,-.045,'tinta') for k in range(4)]
    R.append(ficha(1,b,.165,-.092,.82,1.08,-.09,.61,.95,.47,.8,.2,'tomate',(ex,(-.46,0,1.2)),claro=True))
    # 2 Rolo
    b=[cil(.5,.5,.09,(0,-.14,.9),'gris',.03,72,(Q,0,0)),cil(.5,.5,.09,(0,.14,.9),'gris',.03,72,(Q,0,0)),cil(.42,.42,.24,(0,0,.9),'tinta',.0,64,(Q,0,0)),tor(.5,.036,(0,-.14,.9),'mostaza',(Q,0,0),72),tor(.5,.036,(0,.14,.9),'mostaza',(Q,0,0),72)]
    b+=[cil(.075,.075,.016,(.385*math.cos(a),-.188,.9+.385*math.sin(a)),'mostaza',.005,32,(Q,0,0)) for a in [Q+k*math.pi*2/5 for k in range(5)]]
    b+=[tubo([(.38,0,.62),(.58,0,.5),(.62,0,.32),(.8,0,.25)],.035,'tomate'),punta((.8,0,.25),.0352,'tomate')]
    R.append(ficha(2,b,.13,-.186,.95,1,-.185,.76,.9,.46,.92,.15,'chicle',claro=True))
    # 3 Zapping
    b=[caja(.56,.26,1.12,(0,0,.98),'violeta',.09),cil(.045,.045,.03,(-.17,-.13,1.445),'tomate',.01,28,(Q,0,0)),caja(.2,.03,.065,(.1,-.13,1.445),'mostaza',.02)]
    for r in range(2):
        for k in range(3): b.append(cil(.05,.05,.036,(-.16+k*.16,-.133,.63-r*.13),['mostaza','crema','cian','tomate','menta','chicle'][r*3+k],.012,28,(Q,0,0)))
    b+=[tubo([(.12,0,1.48),(.14,0,1.68),(.1,0,1.8)],.02,'tinta'),esf(.056,(.1,0,1.83),'tomate',u=24)]
    R.append(ficha(3,b,.122,-.132,1.2,1.0,-.13,.985,.85,.28,1.0,.13,'menta'))
    # 4 Don VHS
    b=[caja(1.1,.26,.66,(0,0,.76),'tinta',.05),caja(.9,.024,.33,(0,-.128,.82),'crema',.011),caja(.72,.03,.045,(0,-.128,1.03),'tomate',.014),caja(1.0,.2,.05,(0,0,1.1),'gris',.015)]
    b+=[cil(.185,.185,.02,(x,-.145,.82),'azul',.007,48,(Q,0,0)) for x in(-.24,.24)]
    P=[(-.1,-.02,1.1),(-.2,-.1,1.24),(-.02,-.06,1.32),(.12,0,1.2),(.24,-.05,1.3)]; b+=[tubo(P,.024,'gris'),punta(P[-1],.0242,'gris')]
    R.append(ficha(4,b,.24,-.146,.82,.98,-.13,.6,.62,.53,.78,.24,'mostaza',claro=True))
    # 5 Tresdé
    b=[esf(.4,(0,0,.86),'mostaza',(1.05,.82,1.08),u=56),caja(1.02,.09,.42,(0,-.3,.98),'crema',.035),caja(.39,.03,.28,(-.24,-.342,.98),'cian',.014),caja(.39,.03,.28,(.24,-.342,.98),'tomate',.014),caja(.05,.42,.1,(-.475,-.1,1.0),'crema',.015),caja(.05,.42,.1,(.475,-.1,1.0),'crema',.015)]
    for k in range(7): a=k*.8976; p=[(.07*math.cos(a),.07*math.sin(a),1.24),(.17*math.cos(a),.15*math.sin(a),1.42),(.29*math.cos(a),.24*math.sin(a),1.4)]; b+=[tubo(p,.034,'tinta'),punta(p[-1],.0342,'tinta')]
    R.append(ficha(5,b,.24,-.356,.98,.84,-.303,.7,.92,.38,.8,.15,'azul',sup=lambda x,z:(.303-.328*math.sqrt(max(0,1-(x/.42)**2-((z-.16)/.432)**2)))))
    # 6 Sorbete
    b=[torno([(.275,.4),(.29,.413),(.4,1.18)],96,'cian'),torno([(.40,1.165),(.425,1.165),(.44,1.18),(.43,1.22),(.415,1.235),(.33,1.235),(.33,1.275),(.315,1.29)],72,'blanco'),torno([(.302,.47),(.3125,.555)],96,'blanco')]
    P=[(.08,0,1.2),(.1,0,1.62),(.12,0,1.72),(.34,-.05,1.82)]; b+=[tubo(P,.05,'tomate'),cil(.036,.036,.006,(.3412,-.0503,1.8205),'tinta',0,24,(0,1.13,-.22))]
    R.append(ficha(6,b,.13,-.342,.93,1.03,-.325,.745,.93,.36,.82,.14,'tomate',sup=curva(.335,.143)))
    # 7 Butaquita
    b=[caja(.86,.2,.92,(0,.16,.98),'tomate',.09),caja(.8,.46,.2,(0,-.08,.52),'rojo2',.07),caja(.13,.56,.4,(-.45,-.03,.64),'tinta',.05),caja(.13,.56,.4,(.45,-.03,.64),'tinta',.05),caja(.7,.05,.055,(0,.055,1.365),'mostaza',.02)]
    R.append(ficha(7,b,.16,.056,1.1,1.12,.058,.86,1.0,.45,.86,.2,'violeta',brz=(True,True)))
    return R
def oclusion(r,rayos=56,lejos=.34):
    H=[o for o in r.children_recursive if o.type=='MESH']; bpy.context.view_layer.update(); V=[];P=[]
    for o in H:
        if '_brazo' in o.name or '_extra' in o.name: continue
        n=len(V); V+=[o.matrix_world@v.co for v in o.data.vertices]; P+=[[n+i for i in p.vertices] for p in o.data.polygons]
    T=BVHTree.FromPolygons(V,P); D=[]
    for k in range(rayos): u=(k+.5)/rayos; t=math.sqrt(u); f=k*2.39996; D.append((t*math.cos(f),t*math.sin(f),math.sqrt(1-u)))
    for o in H:
        at=o.data.attributes.new('_occ','FLOAT','POINT'); X=np.zeros(len(o.data.vertices),np.float32)
        if not any(k in o.name for k in('_ojo','_boca','_extra')):
            for v in o.data.vertices:
                N=v.normal.normalized(); p=o.matrix_world@v.co+N*.006; A=N.orthogonal().normalized(); C=N.cross(A); s=0
                for a,b,c in D:
                    h=T.ray_cast(p,A*a+C*b+N*c,lejos)
                    if h[0] is not None: s+=(1-h[3]/lejos)**.7
                X[v.index]=s/rayos
            E=np.array([e.vertices[:] for e in o.data.edges]) # un suavizado corto para que no queden manchas
            for _ in range(2): S=X.copy(); c=np.ones(len(X)); np.add.at(S,E[:,0],X[E[:,1]]); np.add.at(S,E[:,1],X[E[:,0]]); np.add.at(c,E[:,0],1); np.add.at(c,E[:,1],1); X=(S/c).astype(np.float32)
        if '_brazo' not in o.name and '_cuerpo' not in o.name and '_extra' not in o.name: # las líneas de tinta de la cara y la suela van negras del todo
            L=B.lin(B.K['tinta']); ca=o.data.color_attributes['Col'].data
            for l in o.data.loops:
                v=o.data.vertices[l.vertex_index].co
                if abs(ca[l.index].color[0]-L[0])<.002 and ('_pierna' not in o.name or v.z<-.38): X[l.vertex_index]=1
        at.data.foreach_set('value',X)
def compacta(ruta): # normales en 8 bits, color en 16 y oclusión en 8: menos de la mitad de peso
    import struct,json
    d=open(ruta,'rb').read(); n=struct.unpack('<I',d[12:16])[0]; j=json.loads(d[20:20+n]); b=d[28+n:]; CT={5120:'i1',5121:'u1',5122:'<i2',5123:'<u2',5125:'<u4',5126:'<f4'}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}; out=bytearray(); views=[]; acs=[]
    def lee(i): a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; k=NC[a['type']]; return np.frombuffer(b,CT[a['componentType']],a['count']*k,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,k),a
    def mete(x,ct,tipo,norm=False,stride=0,target=34962,**e):
        while len(out)%4: out.append(0)
        o=len(out); out.extend(x.tobytes()); v={'buffer':0,'byteOffset':o,'byteLength':len(out)-o,'target':target}
        if stride: v['byteStride']=stride
        views.append(v); a={'bufferView':len(views)-1,'componentType':ct,'count':e.pop('count'),'type':tipo,**e}
        if norm: a['normalized']=True
        acs.append(a); return len(acs)-1
    for m in j['meshes']:
        for p in m['primitives']:
            A=p['attributes']; P,_=lee(A['POSITION']); N,_=lee(A['NORMAL']); C,ca=lee(A['COLOR_0']); O,_=lee(A['_OCC']); c=len(P); C=C[:,:3].astype(float)/(1 if ca['componentType']==5126 else np.iinfo(C.dtype).max); I,_=lee(p['indices'])
            n8=np.zeros((c,4),'i1'); n8[:,:3]=np.round(N*127); c16=np.zeros((c,4),'<u2'); c16[:,:3]=np.round(C*65535); o8=np.zeros((c,4),'u1'); o8[:,:1]=np.round(np.clip(O,0,1)*255)
            p['attributes']={'POSITION':mete(P.astype('<f4'),5126,'VEC3',count=c,min=P.min(0).tolist(),max=P.max(0).tolist()),'NORMAL':mete(n8,5120,'VEC3',True,4,count=c),'COLOR_0':mete(c16,5123,'VEC3',True,8,count=c),'_OCC':mete(o8,5121,'SCALAR',True,4,count=c)}
            p['indices']=mete(I.astype('<u2' if c<65535 else '<u4'),5123 if c<65535 else 5125,'SCALAR',target=34963,count=len(I))
    while len(out)%4: out.append(0)
    j['accessors']=acs; j['bufferViews']=views; j['buffers']=[{'byteLength':len(out)}]; j['extensionsUsed']=j['extensionsRequired']=['KHR_mesh_quantization']; s=json.dumps(j,separators=(',',':')).encode(); s+=b' '*(-len(s)%4)
    open(ruta,'wb').write(struct.pack('<III',0x46546C67,2,28+len(s)+len(out))+struct.pack('<II',len(s),0x4E4F534A)+s+struct.pack('<II',len(out),0x004E4942)+bytes(out)); print(os.path.basename(ruta),28+len(s)+len(out))
if __name__=='__main__':
    L=modelar()
    for r in L: oclusion(r); print(r.name,sum(len(o.data.polygons) for o in r.children_recursive),flush=True)
    def sale(nombre):
        bpy.ops.object.select_all(action='DESELECT')
        for r in L:
            r.select_set(True)
            for h in r.children_recursive: h.select_set(True)
        bpy.ops.export_scene.gltf(filepath=B.SAL+nombre,export_format='GLB',use_selection=True,export_yup=True,export_apply=True,export_materials='NONE',export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_active_vertex_color_when_no_material=True,export_animations=False,export_attributes=True,export_texcoords=False); compacta(B.SAL+nombre)
    sale('fichas.glb')
    # versión liviana para teles y celulares flojos: misma silueta con cerca de un tercio de los triángulos
    for r in L:
        for o in r.children_recursive:
            n=len(o.data.polygons)
            if n<200: continue
            m=o.modifiers.new('d','DECIMATE'); m.ratio=max(.22,min(.6,(260 if '_ojo' in o.name else 1500)/n)) if '_boca' not in o.name else .6
    sale('fichas-l.glb')
