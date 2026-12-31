import sys,os
AQUI=os.path.dirname(os.path.abspath(__file__)); exec(open(AQUI+'/3_blender.py').read())
import numpy as np
RAP='--rapido' in sys.argv; VER='--ver' in sys.argv; SOLOV='--vertices' in sys.argv
modelar=modelar_fichas(); # los personajes que ve el jugador los exporta 5_fichas.py; estos solo sirven para la escena
MOD={o.name:o for o in bpy.data.objects if o.type=='MESH'}
for o in list(bpy.data.objects): o.hide_render=True; o.hide_set(True)
def copia(n,loc,e,rot=(0,0,0),nom='u'):
    o=MOD[n]; me=o.data.copy(); me.transform(Matrix.Translation(o.location if n.endswith('extra') or n.endswith('cuerpo') else (0,0,0)))
    c=bpy.data.objects.new(nom,me); col.objects.link(c); c.location=loc; c.scale=(e,)*3; c.rotation_euler=rot; return c
# ---- tablero -----
def uv(o,s=S):
    # dos juegos de coordenadas: UVMap para el dibujo y Luz para la luz horneada.
    # los costados toman un color liso (tinta, o el azul del marco) y solo la luz de al lado
    me=o.data; me.uv_layers.new(name='UVMap'); me.uv_layers.new(name='Luz'); u=me.uv_layers['UVMap'].data; w=me.uv_layers['Luz'].data
    e=-.2 if o.name=='base' else .16 if o.name=='centro' else .055; liso=(.5,.004) if o.name=='base' else (.5,.5)
    for p in me.polygons:
        n=(o.matrix_world.to_3x3()@p.normal); lado=n.z<.3
        for i in p.loop_indices:
            v=o.matrix_world@me.vertices[me.loops[i].vertex_index].co; k=e if lado else 0
            w[i].uv=((v.x+n.x*k+s)/(2*s),(v.y+n.y*k+s)/(2*s)); u[i].uv=liso if lado else w[i].uv
def pie(bm,z,g): # el pie sale apenas hacia afuera y se hunde: tapa el dibujo de la base, que si no asoma como una línea de color
    bm.normal_update(); V=[v for v in bm.verts if abs(v.co.z-z)<1e-3]; D={}
    for v in V:
        n=Vector((0,0,0)); K_=[]
        for f in v.link_faces:
            q=Vector((f.normal.x,f.normal.y,0))
            if q.length>.5: K_.append(q.normalized())
        n=sum(K_,Vector((0,0,0))); D[v]=n.normalized()*(g/max(.5,n.normalized().dot(K_[0])))
    for v in V: v.co+=D[v]; v.co.z-=.04
tab=[]
for c in T['celdas']:
    bm=bmesh.new(); vs=[bm.verts.new((p[0]-c['x'],p[1]-c['y'],-c['h'])) for p in c['poli']]; f=bm.faces.new(vs)
    r=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,vec=(0,0,c['h']),verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)])
    pie(bm,-c['h'],.042); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bmesh.ops.bevel(bm,geom=[e for e in bm.edges if all(v.co.z>-.01 for v in e.verts)],offset=.07,segments=3,profile=.6,affect='EDGES')
    o=mk(bm,'azul',False); 
    for p in o.data.polygons: p.use_smooth=p.normal.z<.99
    o.name=f"c{c['i']}"; o.location=(c['x'],c['y'],c['h']); tab.append(o)
bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bm.transform(Matrix.Diagonal((26.9,26.9,.7,1))); bmesh.ops.bevel(bm,geom=[e for e in bm.edges if abs(e.verts[0].co.z-e.verts[1].co.z)>.1],offset=.9,segments=8,profile=.5,affect='EDGES'); bis(bm,.12); xf(bm,(0,0,-.35)); base=mk(bm,'tinta'); base.name='base'; tab.append(base)
bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=96,radius1=3.05,radius2=3.05,depth=2.15); pie(bm,-1.075,.05); bmesh.ops.bevel(bm,geom=[e for e in bm.edges if all(v.co.z>1 for v in e.verts)],offset=.1,segments=3,profile=.5,affect='EDGES'); xf(bm,(0,0,1.075)); ce=mk(bm,'tomate'); ce.name='centro'; tab.append(ce)
bpy.context.view_layer.update()
for o in tab: uv(o); o.data.color_attributes.remove(o.data.color_attributes[0])
VER or exportar(tab,SAL+'tablero.glb')
if '--tablero' in sys.argv: sys.exit() # solo la geometría de las casillas
# material: blanco para la cámara (solo guarda luz), a color para los rebotes
m=bpy.data.materials.new('lam'); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=1; b.inputs['Specular IOR Level'].default_value=0
im=n.nodes.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(os.path.abspath(SAL+'tablero.webp')); mx=n.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; lp=n.nodes.new('ShaderNodeLightPath')
n.links.new(lp.outputs['Is Camera Ray'],mx.inputs[0]); n.links.new(im.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=(.8,.8,.8,1); n.links.new(mx.outputs[2],b.inputs['Base Color'])
for o in tab: o.data.materials.append(m)
# ---- trofeo ----
tr=[cil(1.15,1.0,.35,(0,0,.17),'tinta',.06,48),cil(.55,.75,.5,(0,0,.6),'mostaza',.05,48)]
tr+=[cil(.72,1.05,1.7,(0,0,1.7),'mostaza',0,72,fc=lambda f:'#ffd45c' if int((math.atan2(f.calc_center_median().y,f.calc_center_median().x)+math.pi)/(2*math.pi)*16)%2 else '#e08a00'),tor(1.06,.07,(0,0,2.55),'#ffd45c')]
for a in range(14): tr+=pochoclo(.75*math.cos(a*.449),.75*math.sin(a*.449),2.68,2.6,'#ffd45c')
for a in range(8): tr+=pochoclo(.36*math.cos(a*.785),.36*math.sin(a*.785),2.95,2.6,'#ffe9a8')
tro=une(tr,'trofeo'); VER or exportar([tro],SAL+'trofeo.glb'); tro.location=(0,0,2.15); tro.data.materials.append(matvc()); tro.visible_camera=False
# ---- escenario ----
esc=[]
bm=bmesh.new(); A=64; Rr=[0,4,8,11,13,15,17,19,22,26,32,40,52]; g=[[bm.verts.new((r*math.cos(2*math.pi*k/A),r*math.sin(2*math.pi*k/A),-.72)) for k in range(A)] if r else [bm.verts.new((0,0,-.72))]*A for r in Rr]
for i in range(1,len(Rr)):
    for k in range(A):
        a,b_,c_,d=g[i-1][k],g[i][k],g[i][(k+1)%A],g[i-1][(k+1)%A]; bm.faces.new((a,b_,c_) if i==1 else (a,b_,c_,d))
piso=mk(bm,'chicle',True,lambda f:'#ff8fcb' if int(((math.atan2(f.calc_center_median().y,f.calc_center_median().x)+2*math.pi)/(2*math.pi)*A)+.01)%4<2 else '#f765b0'); piso.name='piso'; piso.data.materials.append(matvc())
def telon(y0,alto,z0,c,am,nx,nz,fr,borde=None,ang=1.25,R=38):
    bm=bmesh.new(); V=[]
    for i in range(nx+1):
        a=(i/nx-.5)*2*ang; f=math.sin(i/nx*fr*2*math.pi); fila=[]
        for j in range(nz+1):
            t=j/nz; r=R+am*f*(1-.35*t)+.25*math.sin(i*.31); z=z0+alto*t
            if borde and j==0: z+=borde*abs(math.sin(i/nx*fr/6*math.pi*2))
            fila.append(bm.verts.new((r*math.sin(a),y0-R+r*math.cos(a),z)))
        V.append(fila)
    for i in range(nx):
        for j in range(nz): bm.faces.new((V[i][j],V[i+1][j],V[i+1][j+1],V[i][j+1]))
    return mk(bm,c)
esc+=[telon(25,34,-.7,'tomate',.75,560,14,52),telon(24,6.5,17.5,'#d92f35',.5,420,8,64,1.8)]
# marquesina
mq=[caja(21,1.0,8.4,(0,0,5.6),'azul',.45),caja(20,.3,7.4,(0,-.45,5.6),'tinta',.35),caja(.9,.9,4,(-7.5,.2,.6),'tinta',.1),caja(.9,.9,4,(7.5,.2,.6),'tinta',.1)]
fu=bpy.data.fonts.load(AQUI+'/bowlby.ttf')
def texto(s,tam,loc,ex,off,frente,lado,bev=.05):
    cu=bpy.data.curves.new('t','FONT'); cu.body=s; cu.font=fu; cu.size=tam; cu.align_x='CENTER'; cu.extrude=ex/2; cu.offset=off; cu.bevel_depth=bev; cu.bevel_resolution=1; cu.resolution_u=6; cu.space_character=.97
    o=bpy.data.objects.new('t',cu); col.objects.link(o); dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o)
    bm=bmesh.new(); bm.from_mesh(me); xf(bm,loc,(Q,0,0)); bm.normal_update(); return mk(bm,frente,False,lambda f:frente if f.normal.y<-.85 else lado)
def cartel(s,tam,loc,ex,off,frente,lado,bev=0,sep=.97): # letras gordas de puntas redondeadas (sin picos), una por una
    from shapely.geometry import Polygon; from shapely.ops import unary_union
    def malla(cu):
        o=bpy.data.objects.new('t',cu); col.objects.link(o); dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o); return me
    cu=bpy.data.curves.new('t','FONT'); cu.body=s; cu.font=fu; cu.size=tam; cu.align_x='CENTER'; cu.resolution_u=8; cu.space_character=sep; me=malla(cu); sal=[]
    U=unary_union([p.buffer(.0005*tam) for p in (Polygon([me.vertices[i].co[:2] for i in p.vertices]) for p in me.polygons) if p.area>1e-9])
    for g in getattr(U,'geoms',[U]):
        g=g.buffer(-.011*tam,quad_segs=6).buffer(.011*tam+off,quad_segs=6).simplify(.0014*tam); cu=bpy.data.curves.new('r','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=ex/2; cu.bevel_depth=bev; cu.bevel_resolution=1; cu.offset=-bev
        for an in [g.exterior,*g.interiors]:
            q=list(an.coords)[:-1]; sp=cu.splines.new('POLY'); sp.points.add(len(q)-1); sp.use_cyclic_u=True
            for a,b in zip(sp.points,q): a.co=(b[0],b[1],0,1)
        bm=bmesh.new(); bm.from_mesh(malla(cu)); xf(bm,loc,(Q,0,0)); bm.normal_update(); sal.append(mk(bm,frente,False,lambda f:frente if f.normal.y<-.85 else lado))
    return sal
mq+=cartel('¡NO ME',4.3,(0,-1.25,6.05),1.3,.04,'blanco','tomate',.05)+cartel('¡NO ME',4.3,(0,-.6,6.05),.3,.22,'azul','azul')+cartel('SPOILEES!',4.75,(0,-1.25,2.45),1.3,.03,'mostaza','tomate',.05)+cartel('SPOILEES!',4.75,(0,-.6,2.45),.3,.22,'azul','azul')
marq=une(mq,'marquesina'); marq.location=(0,17.6,1.2); marq.rotation_euler=(-.1,0,0); esc.append(marq); bpy.context.view_layer.update()
foc=[]
for k in range(24): foc+= [(-9.9+19.8*k/23,9.6),(-9.9+19.8*k/23,1.6)]
for k in range(1,9): foc+= [(-10.25,1.6+8*k/9),(10.25,1.6+8*k/9)]
foc=[tuple(marq.matrix_world@Vector((a,-.6,b))) for a,b in foc]
# bandeja de dados
bd=[cil(4.1,4.3,.5,(0,-19.2,-.45),'tomate',.12,72)]
bm=bmesh.new(); Rb=[0,.6,1.2,1.8,2.4,3.0,3.35,3.65,3.95]; gb=[[bm.verts.new((r*math.cos(2*math.pi*k/56),r*math.sin(2*math.pi*k/56),0)) for k in range(56)] if r else [bm.verts.new((0,0,0))]*56 for r in Rb]
for i in range(1,len(Rb)):
    for k in range(56): bm.faces.new((gb[i-1][k],gb[i][k],gb[i][(k+1)%56]) if i==1 else (gb[i-1][k],gb[i][k],gb[i][(k+1)%56],gb[i-1][(k+1)%56]))
xf(bm,(0,-19.2,-.17)); bd.append(mk(bm,'crema',True,lambda f:'azul' if (f.calc_center_median()-Vector((0,-19.2,-.17))).length>3.3 else 'menta')); bd.append(tor(4.05,.2,(0,-19.2,-.12),'mostaza',n=72)); esc.append(une(bd,'bandeja'))
# utilería gigante
esc+=[copia('p0_cuerpo',(-18.2,3.5,-2.1),4.2,(0,0,.4)),une([cil(.29,.4,.78,(0,0,.79),'cian',.02,56),cil(.44,.42,.07,(0,0,1.2),'blanco',.02,56),cil(.33,.3,.06,(0,0,1.26),'blanco',.02,56),tubo([(.08,0,1.2),(.1,0,1.62),(.12,0,1.72),(.34,-.05,1.82)],.05,'tomate')],'vaso')]
esc[-1].location=(18.4,2.5,-2.3); esc[-1].scale=(4,)*3; esc[-1].rotation_euler=(0,0,-.5)
PISO=-.72
def prisma(P,esp,c): # polígono (x,z) parado, con espesor en y
    bm=bmesh.new(); f=bm.faces.new([bm.verts.new((x,-esp/2,z)) for x,z in P]); r=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,vec=(0,esp,0),verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bis(bm,.02,2); return mk(bm,c,False)
def listones(L,al,esp,sesgo,n=7): # palo de claqueta: franjas inclinadas que terminan justo en el borde
    o=[]; cl=lambda v:max(0,min(L,v))
    for k in range(-1,n+1):
        a,b=k*L/n,(k+1)*L/n; P=[]
        for q in ((cl(a),0),(cl(b),0),(cl(b+sesgo),al),(cl(a+sesgo),al)):
            if not P or math.dist(q,P[-1])>1e-4: P.append(q)
        if len(P)>2 and math.dist(P[0],P[-1])<1e-4: P.pop()
        if len(P)>2 and abs(sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P))))>1e-3: o.append(prisma(P,esp,'mostaza' if k%2 else 'tinta'))
    return o
# claqueta parada y abierta
abre=[*listones(3.3,.46,.5,.32)]; [o.data.transform(Matrix.Translation((-1.65,0,2.66))@Matrix.Rotation(-.36,4,'Y')) for o in abre]
base_=[*listones(3.3,.46,.5,-.32)]; [o.data.transform(Matrix.Translation((-1.65,0,2.1))) for o in base_]
cl=[caja(3.3,.5,2.1,(0,0,1.05),'gris',.07),caja(2.9,.04,.06,(0,-.255,1.42),'crema',.01),caja(2.9,.04,.06,(0,-.255,.72),'crema',.01),caja(.06,.04,.6,(0,-.255,.38),'crema',.01),*cartel('TOMA 1',.52,(0,-.27,1.6),.05,0,'crema','crema',0,1.06),*cartel('¡ACCIÓN!',.46,(0,-.27,.9),.05,0,'mostaza','mostaza',0,1.08),cil(.12,.12,.56,(-1.5,0,2.62),'crema',.03,20,(Q,0,0))]
cl=une(cl+base_+abre,'claqueta'); cl.location=(-17.8,-9.8,PISO); cl.rotation_euler=(0,0,.55); esc.append(cl)
# rollo de película acostado, con la cinta enrollada y la punta apoyada en el piso
ro=[cil(1.3,1.3,.2,(0,0,.1),'gris',.06,56),cil(1.3,1.3,.2,(0,0,.82),'gris',.06,56),tor(1.3,.08,(0,0,.1),'mostaza',n=56),tor(1.3,.08,(0,0,.82),'mostaza',n=56),*[cil(1.12,1.12,.1,(0,0,.26+.1*k),'tomate',0,56) for k in range(5)],cil(.26,.26,.12,(0,0,.95),'mostaza',.03,32)]
ro+=[tor(1.125,.018,(0,0,z),'rojo2',n=56) for z in (.3,.41,.52,.63)]
ro+=[cil(.27,.27,.05,(.78*math.cos(a),.78*math.sin(a),.925),'mostaza',.015,28) for a in [k*math.pi*2/5+.3 for k in range(5)]]
def cinta(P,al,esp,c): # tira de película: camino (x,y,z de abajo) con alto y espesor
    bm=bmesh.new(); F=[]
    for i,p in enumerate(P):
        a,b=P[max(0,i-1)],P[min(len(P)-1,i+1)]; d=math.dist(a[:2],b[:2]); nx,ny=-(b[1]-a[1])/d*esp/2,(b[0]-a[0])/d*esp/2
        F.append([bm.verts.new((p[0]+s*nx,p[1]+s*ny,p[2]+z)) for s,z in ((1,0),(1,al),(-1,al),(-1,0))])
    for a,b in zip(F,F[1:]):
        for k in range(4): bm.faces.new((a[k],a[(k+1)%4],b[(k+1)%4],b[k]))
    bm.faces.new(F[0]); bm.faces.new(F[-1][::-1]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); return mk(bm,c)
ro.append(cinta([(1.0+2.3*t,-.5-.9*t+.34*math.sin(t*7.5),.24*(1-min(1,t*2.2))**2) for t in [k/40 for k in range(41)]],.42,.05,'tomate'))
ro=une(ro,'rollo'); ro.location=(17.6,-10.2,PISO); ro.rotation_euler=(0,0,.5); esc.append(ro)
lp_=[caja(5,.25,2.1,(0,0,1.05),'crema',.2),caja(1.9,.3,1.35,(-1.2,-.03,1.1),'cian',.12),caja(1.9,.3,1.35,(1.2,-.03,1.1),'tomate',.12),caja(.2,3.6,.4,(-2.4,1.8,1.4),'crema',.08),caja(.2,3.6,.4,(2.4,1.8,1.4),'crema',.08)]
g3=une(lp_,'g3'); g3.location=(17.2,-16.5,-.7); g3.rotation_euler=(-.05,0,.55); esc.append(g3)
def entrada(c,c2,t): # entrada de cine troquelada
    M_=lambda s:[(s*1.8-s*.24*math.cos(a),s*.24*math.sin(a)) for a in [Q-k*math.pi/10 for k in range(11)]]
    P=[(1.8,-.85)]+M_(1)[::-1]+[(1.8,.85),(-1.8,.85)]+[(x,-y) for x,y in M_(-1)]+[(-1.8,-.85)]
    o=prisma(P,.1,c); o.data.transform(Matrix.Rotation(-Q,4,'X')); L=[o]
    for y in (.68,-.68): L.append(caja(2.9,.05,.03,(0,y,.055),c2,.005))
    for k in range(6): L.append(caja(.05,.13,.03,(.98,-.5+k*.2,.055),c2,.005))
    w=une(cartel(t,.62,(0,0,0),.04,0,c2,c2,0,1.05),'t'); w.data.transform(Matrix.Translation((-.33,-.23,.055))@Matrix.Rotation(-Q,4,'X')); L.append(w)
    e_=[(.2*(1 if k%2 else .45)*math.cos(Q+k*math.pi/5+math.pi/5),.2*(1 if k%2 else .45)*math.sin(Q+k*math.pi/5+math.pi/5)) for k in range(10)]
    s=prisma(e_,.03,c2); s.data.transform(Matrix.Translation((1.32,0,.055))@Matrix.Rotation(-Q,4,'X')); L.append(s); return une(L,'entrada')
for x,y,r,c,c2,t in ((-17,-15.6,.38,'mostaza','tinta','SALA 1'),(-15,-18.3,-.12,'cian','tinta','SALA 2')): o=entrada(c,c2,t); o.location=(x,y,PISO+.05); o.rotation_euler=(0,0,r); esc.append(o)
ocup=[(-18.2,3.5,2.6),(18.4,2.5,2.5),(17.6,-10.2,2.2),(19.8,-10.6,1.6),(-17.8,-9.8,2.5),(17.2,-16.5,3.0),(16.0,-13.6,2.0),(20.2,-14.8,2.0),(-17,-15.6,2.4),(-15,-18.3,2.4),(0,-19.2,5)] # nada de pochoclos metidos adentro de otra cosa
for _ in range(90):
    a=random.uniform(0,6.28); r=random.uniform(15.5,24); x,y=r*math.cos(a),r*math.sin(a)
    if abs(x)<5.5 and y<0 or y>14: continue
    if max(abs(x),abs(y))<14.6: continue
    if any(math.dist((x,y),q[:2])<q[2]+.55 for q in ocup) or sum(1 for q in ocup if q[2]==.7)>=30: continue
    ocup.append((x,y,.7))
    esc.append(une(pochoclo(x,y,-.45,random.uniform(2.2,3.6)),'pk'))
for o in esc: o.data.materials.append(matvc()) if not o.data.materials else None
# ---- luces ----
def luz(t,loc,ob,en,c,tam=4,ang=.6):
    l=bpy.data.lights.new('l',t); l.energy=en; l.color=lin(c)[:3]
    if t=='AREA': l.size=tam
    else: l.spot_size=ang; l.spot_blend=.6; l.shadow_soft_size=tam
    o=bpy.data.objects.new('l',l); o.location=loc; col.objects.link(o); o.rotation_euler=(Vector(ob)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
luz('AREA',(-15,-17,24),(0,0,0),6800,'#ffe2b8',7); luz('AREA',(21,9,17),(2,0,0),3600,'#ff7ac0',6); luz('SPOT',(0,-6,27),(0,0,1),9000,'#fff0c0',1.2,.42); luz('AREA',(0,-26,17),(0,17,7),3200,'#ffe9cf',6)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.22,.27,.95,1); bg.inputs[1].default_value=.55
em=bpy.data.materials.new('em'); em.use_nodes=True; e=em.node_tree.nodes['Principled BSDF']; e.inputs['Emission Color'].default_value=lin('#ffcf6b'); e.inputs['Emission Strength'].default_value=9
bul=[]
for p in foc: q=esf(.17,p,'crema',u=10); q.data.materials.append(em); bul.append(q)
sc.render.engine='CYCLES'; cy=sc.cycles; cy.use_denoising=True; cy.max_bounces=5; cy.diffuse_bounces=4; sc.view_settings.view_transform='Raw'; cy.caustics_reflective=cy.caustics_refractive=False; cy.sample_clamp_indirect=6
def cam(tipo,loc,ob=None,**k):
    cd=bpy.data.cameras.new('c'); cd.type=tipo; c=bpy.data.objects.new('c',cd); c.location=loc; col.objects.link(c)
    if ob is not None: c.rotation_euler=(Vector(ob)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    for a,b in k.items(): setattr(cd,a,b)
    sc.camera=c; return c
def rend(ruta,rx,ry,mu,fmt='OPEN_EXR'):
    if SOLOV: return
    sc.render.resolution_x=rx; sc.render.resolution_y=ry; cy.samples=mu//4 if RAP else mu; sc.render.image_settings.file_format=fmt; sc.render.filepath=ruta; bpy.ops.render.render(write_still=True)
def leer(ruta):
    i=bpy.data.images.load(ruta); a=np.empty(len(i.pixels),dtype=np.float32); i.pixels.foreach_get(a); return a.reshape(i.size[1],i.size[0],4)[::-1,:,:3]
def srgb(a): a=np.clip(a,0,1); return np.where(a<=.0031308,a*12.92,1.055*a**(1/2.4)-.055)
if VER: # solo mirar la utilería, sin tocar los archivos
    sc.view_settings.view_transform='Standard'; piso.visible_camera=True
    for i,(p_,o_) in enumerate([((-12,-19,5),(-17.4,-12,.4)),((13,-19,5),(18,-11.5,0)),((0,-6,8),(0,17,7)),((-13,-24,5),(-16,-16.5,-.7))]): cam('PERSP',p_,o_,lens=38); rend(f'/tmp/ver{i}.png',960,600,24,'PNG')
    sys.exit()
from PIL import Image
info=json.load(open(SAL+'horneado.json')) if SOLOV else {}
# 1) mapa de luz del tablero
for o in esc+[piso]+bul: o.visible_camera=False
cam('ORTHO',(0,0,40),(0,0,0),ortho_scale=2*S).rotation_euler=(0,0,0); rend('/tmp/luz.exr',1024 if RAP else 1536,1024 if RAP else 1536,56)
if not SOLOV: a=leer('/tmp/luz.exr'); M=float(np.percentile(a,99.7)); info['luzMax']=M; print('LUZ',a.mean(),M); Image.fromarray((srgb(a/M)*255).astype('uint8')).save(SAL+'luz.webp',quality=92)
# 2) piso terminado
for o in tab: o.visible_camera=False
piso.visible_camera=True
cam('ORTHO',(0,0,40),(0,0,0),ortho_scale=80).rotation_euler=(0,0,0); rend('/tmp/piso.exr',2048,2048,32)
if not SOLOV: a=leer('/tmp/piso.exr'); EXPO=1.0; Image.fromarray((srgb(a*EXPO)*255).astype('uint8')).save(SAL+'piso.webp',quality=90)
for o in esc+tab+bul: o.visible_camera=True
# 3) panorama para iluminar las fichas
tro.visible_camera=False; c=cam('PANO',(0,-2,6)); c.rotation_euler=(Q,0,0); c.data.panorama_type='EQUIRECTANGULAR'; rend('/tmp/amb.hdr',512,256,80,'HDR'); SOLOV or os.replace('/tmp/amb.hdr',SAL+'ambiente.hdr'); tro.visible_camera=True
# 4) vista previa
sc.view_settings.view_transform='Standard'; cam('PERSP',(0,-30,25),(0,-.5,1.5),lens=38); rend('/tmp/previa.png',1280,720,16,'PNG'); sc.view_settings.view_transform='Raw'
# 5) hornear luz en los vértices del escenario
for o in bpy.data.objects: o.select_set(False)
for o in esc:
    o.data=o.data if o.data.users==1 else o.data.copy(); at=o.data.color_attributes.new('Luz','FLOAT_COLOR','CORNER'); o.data.color_attributes.active_color=at; o.select_set(True)
bpy.context.view_layer.objects.active=esc[0]; cy.use_denoising=False; cy.samples=16 if RAP else 72
bpy.ops.object.bake(type='COMBINED',target='VERTEX_COLORS')
for o in esc:
    A=o.data.color_attributes; n=len(o.data.loops); L=np.empty(n*4,dtype=np.float32); A['Luz'].data.foreach_get('color',L); L=L.reshape(n,4)
    vi=np.empty(n,dtype=np.int32); o.data.loops.foreach_get('vertex_index',vi); B=np.empty(n*4,dtype=np.float32); A['Col'].data.foreach_get('color',B); B=B.reshape(n,4)
    # suaviza por vértice sin mezclar colores distintos
    key=vi.astype(np.int64)*4096+(np.round(B[:,:3]@np.array([1,9,81]),2)*7).astype(np.int64)%4096; u,inv=np.unique(key,return_inverse=True)
    s=np.zeros((len(u),3)); np.add.at(s,inv,L[:,:3]); cnt=np.bincount(inv)[:,None]; L[:,:3]=np.clip((s/cnt)[inv],0,1); L[:,3]=1
    A['Luz'].data.foreach_set('color',L.astype(np.float32).ravel()); A.remove(A['Col']); A.active_color=A['Luz']; A.render_color_index=A.find('Luz'); o.data.materials.clear()
exportar(esc,SAL+'escena.glb')
info['focos']=[[round(p[0],2),round(p[2],2),round(-p[1],2)] for p in foc]; json.dump(info,open(SAL+'horneado.json','w')); print('LISTO')
