import sys; sys.path.insert(0,'/home/claude/juego/herramientas')
exec(open('/home/claude/juego/herramientas/3_blender.py').read().replace('__file__',"'/home/claude/juego/herramientas/x.py'"))
R=modelar_fichas()
exportar(R,SAL+'fichas.glb')
for i,r in enumerate(R):
    r.location=((i%4)*1.75-2.6,-(i//4)*1.6,0 if i<4 else 0); r.rotation_euler=(0,0,.2)
    for h in r.children: h.data.materials.append(matvc())
sc.render.engine='CYCLES'; sc.cycles.samples=24; sc.cycles.use_denoising=True; sc.render.resolution_x=1100; sc.render.resolution_y=700
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.35,.4,.9,1); w.node_tree.nodes['Background'].inputs[1].default_value=.9
l=bpy.data.lights.new('k','AREA'); l.energy=700; l.size=4; lo=bpy.data.objects.new('k',l); lo.location=(-4,-6,7); col.objects.link(lo); lo.rotation_euler=(Vector((0,0,0))-lo.location).to_track_quat('-Z','Y').to_euler()
caja(30,30,.1,(0,0,-.05),'chicle',0).data.materials.append(matvc())
cd=bpy.data.cameras.new('c'); c=bpy.data.objects.new('c',cd); c.location=(0,-9.5,4.6); c.rotation_euler=(Vector((0,-.5,.65))-c.location).to_track_quat('-Z','Y').to_euler(); cd.lens=46; col.objects.link(c); sc.camera=c
sc.view_settings.view_transform='Standard'
sc.render.filepath='/tmp/fichas.png'; bpy.ops.render.render(write_still=True)
