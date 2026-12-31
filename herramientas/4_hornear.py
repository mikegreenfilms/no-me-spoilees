import sys,os
AQUI=os.path.dirname(os.path.abspath(__file__)); exec(open(AQUI+'/3_blender.py').read())
import numpy as np
RAP='--rapido' in sys.argv; SOLOV='--vertices' in sys.argv
modelar=modelar_fichas(); # los personajes que ve el jugador los exporta 5_fichas.py; estos solo sirven para la escena
MOD={o.name:o for o in bpy.data.objects if o.type=='MESH'}
for o in list(bpy.data.objects): o.hide_render=True; o.hide_set(True)
def copia(n,loc,e,rot=(0,0,0),nom='u'):
    o=MOD[n]; me=o.data.copy(); me.transform(Matrix.Translation(o.location if n.endswith('extra') or n.endswith('cuerpo') else (0,0,0)))
    c=bpy.data.objects.new(nom,me); col.objects.link(c); c.location=loc; c.scale=(e,)*3; c.rotation_euler=rot; return c
# ---- tablero -----
def uv(o,s=S):
    me=o.data; u=me.uv_layers.new(name='UVMap')
    for p in me.polygons: # los costados toman la tinta del borde: quedan lisos
        for i in p.loop_indices:
            v=o.matrix_world@me.vertices[me.loops[i].vertex_index].co; n=(o.matrix_world.to_3x3()@p.normal); e=.055 if n.z<.3 and o.name!='base' else 0
            u.data[i].uv=((v.x+n.x*e+s)/(2*s),(v.y+n.y*e+s)/(2*s))
tab=[]
for c in T['celdas']:
    bm=bmesh.new(); vs=[bm.verts.new((p[0]-c['x'],p[1]-c['y'],-c['h'])) for p in c['poli']]; f=bm.faces.new(vs)
    r=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,vec=(0,0,c['h']),verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bmesh.ops.bevel(bm,geom=[e for e in bm.edges if all(v.co.z>-.01 for v in e.verts)],offset=.07,segments=3,profile=.6,affect='EDGES')
    o=mk(bm,'azul',False); 
    for p in o.data.polygons: p.use_smooth=p.normal.z<.99
    o.name=f"c{c['i']}"; o.location=(c['x'],c['y'],c['h']); tab.append(o)
bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bm.transform(Matrix.Diagonal((26.9,26.9,.7,1))); bmesh.ops.bevel(bm,geom=[e for e in bm.edges if abs(e.verts[0].co.z-e.verts[1].co.z)>.1],offset=.9,segments=8,profile=.5,affect='EDGES'); bis(bm,.12); xf(bm,(0,0,-.35)); base=mk(bm,'tinta'); base.name='base'; tab.append(base)
ce=cil(3.05,3.05,2.15,(0,0,1.075),'tomate',.1,72); ce.name='centro'; tab.append(ce)
bpy.context.view_layer.update()
for o in tab: uv(o); o.data.color_attributes.remove(o.data.color_attributes[0])
exportar(tab,SAL+'tablero.glb')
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
tro=une(tr,'trofeo'); exportar([tro],SAL+'trofeo.glb'); tro.location=(0,0,2.15); tro.data.materials.append(matvc()); tro.visible_camera=False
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
mq+=[texto('¡NO ME',4.3,(0,-1.25,6.05),1.3,0,'blanco','tomate'),texto('¡NO ME',4.3,(0,-.6,6.05),.3,.16,'azul','azul',.02),texto('SPOILEES!',4.75,(0,-1.25,2.45),1.3,0,'mostaza','tomate'),texto('SPOILEES!',4.75,(0,-.6,2.45),.3,.16,'azul','azul',.02)]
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
esc+=[copia('p0_cuerpo',(-18.2,3.5,-2.1),4.2,(0,0,.4)),copia('p6_cuerpo',(18.4,2.5,-2.3),4.0,(0,0,-.5)),copia('p2_cuerpo',(17.6,-10.5,-.75),2.6,(-1.45,0,.5)),copia('p1_cuerpo',(-17.8,-9.8,-2.0),3.2,(-.35,0,.55)),copia('p1_extra',(-17.8,-9.8,-2.0),3.2,(-.35,0,.55))]
for o in esc[-5:]: pass
esc[-3].location.z=-.2
lp_=[caja(5,.25,2.1,(0,0,1.05),'crema',.2),caja(1.9,.3,1.35,(-1.2,-.03,1.1),'cian',.12),caja(1.9,.3,1.35,(1.2,-.03,1.1),'tomate',.12),caja(.2,3.6,.4,(-2.4,1.8,1.4),'crema',.08),caja(.2,3.6,.4,(2.4,1.8,1.4),'crema',.08)]
g3=une(lp_,'g3'); g3.location=(17.2,-16.5,-.7); g3.rotation_euler=(-.05,0,.55); esc.append(g3)
for x,y,r,c in ((-16.5,-16.2,.5,'mostaza'),(-14.8,-17.6,.1,'cian')): esc.append(caja(3.6,1.7,.07,(x,y,-.62 if c=='mostaza' else -.55),c,.02,(0,0,r)))
for _ in range(46):
    a=random.uniform(0,6.28); r=random.uniform(15.5,24); x,y=r*math.cos(a),r*math.sin(a)
    if abs(x)<5.5 and y<0 or y>14: continue
    if max(abs(x),abs(y))<14.6: continue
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
