# Blender (módulo bpy): modela fichas, tablero, marquesina, telón y utilería, y hornea la iluminación global con Cycles.
import bpy, bmesh, math, json, os, random, sys
from mathutils import Vector, Matrix
AQ=os.path.dirname(os.path.abspath(__file__)); SAL=AQ+'/../public/assets/'
T=json.load(open(SAL+'tablero.json')); S=T['S']; random.seed(4)
def lin(h):
    h=h.lstrip('#'); v=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(((c/12.92) if c<=.04045 else ((c+.055)/1.055)**2.4) for c in v)+(1,)
K=dict(tinta='#14123a',azul='#2a3fe5',tomate='#f0432e',chicle='#ff8fcb',mostaza='#ffb81c',menta='#12a66a',crema='#fff6e3',violeta='#5a34d6',cian='#22c3e6',blanco='#ffffff',gris='#3a3870',rojo2='#b3202a')
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; col=sc.collection
def mk(bm,c,smooth=True,fc=None):
    me=bpy.data.meshes.new('m'); bm.normal_update()
    a=bm.loops.layers.float_color.new('Col'); L=lin(K.get(c,c))
    for f in bm.faces:
        f.smooth=smooth; v=lin(K.get(fc(f),fc(f))) if fc else L
        for l in f.loops: l[a]=v
    bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('o',me); col.objects.link(o); return o
def bis(bm,b,seg=3):
    if b: bmesh.ops.bevel(bm,geom=[e for e in bm.edges if e.calc_face_angle(0)>.6],offset=b,segments=seg,profile=.5,affect='EDGES',clamp_overlap=True)
def xf(bm,loc=(0,0,0),rot=(0,0,0)):
    bm.transform(Matrix.Translation(loc)@(Matrix.Rotation(rot[2],4,'Z')@Matrix.Rotation(rot[1],4,'Y')@Matrix.Rotation(rot[0],4,'X')))
def caja(sx,sy,sz,loc,c,b=.05,rot=(0,0,0),fc=None):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bm.transform(Matrix.Diagonal((sx,sy,sz,1))); bis(bm,b); xf(bm,loc,rot); return mk(bm,c,True,fc)
def cil(r1,r2,h,loc,c,b=.04,seg=36,rot=(0,0,0),fc=None):
    bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r1,radius2=r2,depth=h); bis(bm,b); 
    ob=None; xf(bm,loc,rot); return mk(bm,c,True,fc)
def esf(r,loc,c,esc=(1,1,1),rot=(0,0,0),u=20):
    bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=u,v_segments=max(8,u//2+2),radius=r); bm.transform(Matrix.Diagonal((*esc,1))); xf(bm,loc,rot); return mk(bm,c)
def tubo(pts,r,c,cierre=True,res=6):
    cu=bpy.data.curves.new('c','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=3; cu.use_fill_caps=True; cu.resolution_u=res
    s=cu.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for p,q in zip(s.bezier_points,pts): p.co=q; p.handle_left_type=p.handle_right_type='AUTO'
    o=bpy.data.objects.new('t',cu); col.objects.link(o); dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o)
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); return mk(bm,c)
def une(obs,nom,piv=(0,0,0),padre=None):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]
    if len(obs)>1: bpy.ops.object.join()
    o=obs[0]; o.name=nom; o.data.name=nom; o.data.transform(Matrix.Translation(-Vector(piv))); o.location=piv
    o.data.color_attributes.active_color_index=0; o.data.color_attributes.render_color_index=0
    if padre: o.parent=padre; o.location=piv
    return o
# ---------- caras y extremidades de dibujo animado ----------
def ojo(x,y,z,e=1): return [esf(.13*e,(x,y,z),'blanco',(.82,.42,1.1)),esf(.075*e,(x+.018*e,y-.036*e,z-.005),'tinta',(.85,.42,1.1)),esf(.024*e,(x+.045*e,y-.068*e,z+.045*e),'blanco',(1,.5,1),u=10)]
def boca(y,z,e=1):
    bm=bmesh.new(); n=14; pts=[(-.15*e+.3*e*i/n, .035*e*-math.sin(math.pi*i/n)) for i in range(n+1)]+[(.15*e*math.cos(math.pi*i/n), -.15*e*math.sin(math.pi*i/n)) for i in range(1,n)]
    vs=[bm.verts.new((a,0,b)) for a,b in pts]; f=bm.faces.new(vs); r=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,vec=(0,.05,0),verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); xf(bm,(0,y,z)); 
    return [mk(bm,'tinta',False), esf(.075*e,(0,y-.004,z-.1*e),'tomate',(1.05,.18,.55))]
def brazo(s,x,z,sube=False,c='tinta'):
    d=s; p=[(x*d,0,z),((x+.17)*d,-.03,z-(.10 if not sube else -.02)),((x+.27)*d,-.05,z+(.12 if sube else -.27))]
    g=p[-1]; up=1 if sube else -1
    m=[tubo(p,.042,c),esf(.1,(g[0],g[1],g[2]+.04*up),'blanco',(1,.8,1.05)),cil(.062,.062,.05,(g[0],g[1],g[2]-.045*up),'blanco',.015,16)]
    for a in (-.5,0,.5): m.append(esf(.043,(g[0]+math.sin(a)*.1,g[1]-.01,g[2]+up*(.05+.1*math.cos(a))),'blanco',(1,1,1.35),(0,a*up,0),10))
    m.append(esf(.042,(g[0]-.1*d,g[1]-.03,g[2]+.02*up),'blanco',(1.3,1,1),u=10)); return m
def pierna(s,x,z0,zap,c='tinta'): return [tubo([(x*s,0,z0),((x+.03)*s,-.02,z0*.55),(x*s,0,.1)],.05,c),esf(.13,(x*s,-.06,.075),zap,(.9,1.35,.62)),caja(.2,.32,.045,(x*s,-.055,.025),'crema',.018)]
def raiz(n):
    e=bpy.data.objects.new(n,None); col.objects.link(e); return e
def ficha(i,cuerpo,ox,oy,oz,oe,by,bz,be,bx,hz,px,zap,extra=None,brz=(True,False),arr='tinta'):
    r=raiz(f'p{i}'); une(cuerpo,f'p{i}_cuerpo',(0,0,.4),r)
    for k,s in (('I',-1),('D',1)): une(ojo(ox*s,oy,oz,oe),f'p{i}_ojo{k}',(ox*s,oy,oz),r)
    une(boca(by,bz,be),f'p{i}_boca',(0,by,bz),r)
    for k,s,u in (('I',-1,brz[1]),('D',1,brz[0])): une(brazo(s,bx,hz,u,arr),f'p{i}_brazo{k}',(bx*s,0,hz),r)
    for k,s in (('I',-1),('D',1)): une(pierna(s,px,.42,zap),f'p{i}_pierna{k}',(px*s,0,.42),r)
    if extra: une(extra[0],f'p{i}_extra',extra[1],r)
    return r
def pochoclo(x,y,z,e=1,c=None):
    o=[]; c=c or random.choice(['crema','crema','#ffe9a8'])
    for k in range(5):
        a=k*2.4; o.append(esf(.085*e*random.uniform(.8,1.2),(x+.07*e*math.cos(a),y+.07*e*math.sin(a),z+.05*e*random.uniform(-1,1)),c,u=10))
    o.append(esf(.05*e,(x,y,z-.05*e),'mostaza',u=8)); return o
def balde(z,rb,rt,h,n=12):
    def fc(f):
        c=f.calc_center_median(); nrm=f.normal
        if abs(nrm.z)>.8: return 'crema'
        return 'tomate' if int((math.atan2(c.y,c.x)+math.pi+math.pi/n)/(2*math.pi)*n)%2 else 'blanco'
    return [cil(rb,rt,h,(0,0,z+h/2),'blanco',.0,72,fc=fc)]
def tor(R,r,loc,c,rot=(0,0,0),n=40):
    bm=bmesh.new(); bmesh.ops.create_circle(bm,segments=10,radius=r); bm.transform(Matrix.Translation((R,0,0))@Matrix.Rotation(math.pi/2,4,'X'))
    bmesh.ops.spin(bm,geom=bm.edges[:]+bm.verts[:],cent=(0,0,0),axis=(0,0,1),angle=2*math.pi,steps=n,use_merge=True); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); xf(bm,loc,rot); return mk(bm,c)
def lente(x,c): return [caja(.4,.1,.34,(x,0,0),c,.045)]
Q=math.pi/2
def modelar_fichas():
    R=[]
    # 0 Popi, el balde
    b=balde(.4,.3,.44,.72)+[tor(.44,.03,(0,0,1.12),'tomate')]
    for a in range(11): b+=pochoclo(.29*math.cos(a*.571),.29*math.sin(a*.571),1.17+.02*(a%3),1.25)
    for a in range(6): b+=pochoclo(.14*math.cos(a*1.05),.14*math.sin(a*1.05),1.31,1.25)
    R.append(ficha(0,b,.13,-.375,.86,1.05,-.365,.68,.95,.36,.8,.14,'azul'))
    # 1 Doña Claqueta
    def fr(f): return 'crema' if int((f.calc_center_median().x+3)*6)%2 else 'tinta'
    b=[caja(.98,.18,.62,(0,0,.74),'tinta',.05),caja(.9,.03,.05,(0,-.095,.96),'crema',.01),caja(.98,.18,.13,(0,0,1.12),'mostaza',.03)]
    b+=[caja(.13,.19,.135,(-.36+k*.24,0,1.12),'tinta',.0,(0,.5,0)) for k in range(4)]
    ex=[caja(.98,.17,.13,(0,0,1.27),'mostaza',.03)]+[caja(.13,.18,.135,(-.36+k*.24,0,1.27),'tinta',.0,(0,-.5,0)) for k in range(4)]
    R.append(ficha(1,b,.16,-.1,.82,1.1,-.105,.63,.95,.47,.8,.2,'tomate',(ex,(-.46,0,1.2))))
    # 2 Rolo, el rollo
    b=[cil(.5,.5,.09,(0,-.14,.9),'gris',.03,48,(Q,0,0)),cil(.5,.5,.09,(0,.14,.9),'gris',.03,48,(Q,0,0)),cil(.42,.42,.24,(0,0,.9),'tinta',.0,48,(Q,0,0)),tor(.5,.035,(0,-.14,.9),'mostaza',(Q,0,0)),tor(.5,.035,(0,.14,.9),'mostaza',(Q,0,0))]
    b+=[cil(.085,.085,.02,(.35*math.cos(a),-.19,.9+.35*math.sin(a)),'mostaza',.005,20,(Q,0,0)) for a in [Q+k*math.pi*2/5 for k in range(5)]]
    b+=[tubo([(.38,0,.62),(.58,0,.5),(.62,0,.32),(.8,0,.25)],.035,'tomate')]
    R.append(ficha(2,b,.13,-.19,.95,1,-.19,.79,.9,.46,.92,.15,'chicle'))
    # 3 Zapping, el control
    b=[caja(.56,.26,1.12,(0,0,.98),'violeta',.09),cil(.05,.05,.03,(-.17,-.13,1.44),'tomate',.01,20,(Q,0,0)),caja(.2,.03,.07,(.1,-.13,1.44),'mostaza',.02)]
    for r in range(2):
        for k in range(3): b.append(cil(.052,.052,.04,(-.16+k*.16,-.135,.62-r*.13),['mostaza','crema','cian','tomate','menta','chicle'][r*3+k],.012,18,(Q,0,0)))
    b+=[tubo([(.12,0,1.5),(.14,0,1.68),(.1,0,1.8)],.018,'tinta'),esf(.05,(.1,0,1.83),'tomate',u=12)]
    R.append(ficha(3,b,.12,-.135,1.18,1.05,-.135,.97,.9,.28,1.0,.13,'menta'))
    # 4 Don VHS
    b=[caja(1.1,.26,.66,(0,0,.76),'tinta',.05),caja(.86,.03,.3,(0,-.13,.82),'crema',.04),caja(.7,.03,.05,(0,-.13,1.03),'tomate',.015),caja(1.0,.2,.05,(0,0,1.1),'gris',.015)]
    b+=[tor(.17,.022,(x,-.145,.82),'azul',(Q,0,0),28) for x in(-.24,.24)]
    b+=[tubo([(-.1,-.02,1.12),(-.2,-.1,1.24),(-.02,-.06,1.32),(.12,0,1.2),(.24,-.05,1.3)],.022,'gris')]
    R.append(ficha(4,b,.24,-.14,.82,1.05,-.145,.69,.62,.53,.78,.24,'mostaza'))
    # 5 Tresdé, lentes 3D (cabeza de cartón)
    b=[esf(.4,(0,0,.86),'mostaza',(1.05,.82,1.08),u=28),caja(1.02,.1,.42,(0,-.3,.98),'crema',.05),caja(.38,.05,.27,(-.24,-.34,.98),'cian',.03),caja(.38,.05,.27,(.24,-.34,.98),'tomate',.03),caja(.05,.5,.1,(-.47,-.08,1.0),'crema',.015),caja(.05,.5,.1,(.47,-.08,1.0),'crema',.015)]
    for k in range(7): a=k*.9; b.append(tubo([(.1*math.cos(a),.1*math.sin(a),1.24),(.2*math.cos(a),.2*math.sin(a),1.4),(.3*math.cos(a),.26*math.sin(a),1.36)],.035,'tinta',res=4))
    R.append(ficha(5,b,.24,-.37,.98,.95,-.345,.72,.95,.38,.8,.15,'azul'))
    # 6 Sorbete, el refresco
    b=[cil(.29,.4,.78,(0,0,.79),'cian',.02,40),cil(.44,.42,.07,(0,0,1.2),'blanco',.02,40),cil(.33,.3,.06,(0,0,1.26),'blanco',.02,40),tubo([(.08,0,1.2),(.1,0,1.62),(.12,0,1.72),(.34,-.05,1.82)],.05,'tomate')]
    b+=[esf(.05,(.36*math.cos(a),.36*math.sin(a),.55+.09*k),'blanco',(.6,.6,.6),u=10) for k,a in enumerate([2.4,-.5,1.2,.3])]
    R.append(ficha(6,b,.13,-.34,.92,1.05,-.325,.74,.95,.36,.82,.14,'tomate'))
    # 7 Butaquita
    b=[caja(.86,.2,.92,(0,.16,.98),'tomate',.09),caja(.8,.46,.2,(0,-.08,.52),'rojo2',.07),caja(.13,.56,.4,(-.45,-.03,.64),'tinta',.05),caja(.13,.56,.4,(.45,-.03,.64),'tinta',.05),caja(.7,.06,.06,(0,.05,1.38),'mostaza',.02)]
    R.append(ficha(7,b,.16,.05,1.1,1.2,.055,.88,1.0,.45,.86,.2,'violeta',brz=(True,True)))
    return R
def exportar(obs,ruta):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs:
        o.select_set(True)
        for h in o.children_recursive: h.select_set(True)
    bpy.ops.export_scene.gltf(filepath=ruta,export_format='GLB',use_selection=True,export_yup=True,export_apply=True,export_materials='NONE',export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_active_vertex_color_when_no_material=True,export_animations=False)
def matvc(nom='vc'):
    m=bpy.data.materials.get(nom)
    if m: return m
    m=bpy.data.materials.new(nom); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=.55
    a=n.nodes.new('ShaderNodeVertexColor'); a.layer_name='Col'; n.links.new(a.outputs['Color'],b.inputs['Base Color']); return m
