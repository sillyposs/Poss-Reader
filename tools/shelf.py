import bpy,sys,math,random
from mathutils import Vector
part,finish,W,scale,samples,out=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]),int(sys.argv[5]),sys.argv[6]
TILT=math.radians(8); D=1.1; random.seed(4)
H=3.14            # one tier on screen, 100px per unit
P=H/math.cos(TILT); T=.415   # pitch and plank thickness
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
COL={'walnut':((.030,.013,.006),(.150,.070,.032),(.36)),'oak':((.235,.115,.042),(.56,.34,.155),(.42)),'painted':((.60,.60,.60),(.70,.70,.70),(.45))}[finish]
def material(axis):
    m=bpy.data.materials.new('w'+axis); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; n.clear()
    N=lambda t,**k:(lambda x:[setattr(x,a,b) for a,b in k.items()] and x or x)(n.new(t))
    o=N('ShaderNodeOutputMaterial'); b=N('ShaderNodeBsdfPrincipled'); l.new(b.outputs[0],o.inputs[0])
    tc=N('ShaderNodeTexCoord'); oi=N('ShaderNodeObjectInfo')
    off=N('ShaderNodeVectorMath',operation='SCALE'); cb=N('ShaderNodeCombineXYZ')
    for i in range(3): l.new(oi.outputs['Random'],cb.inputs[i])
    l.new(cb.outputs[0],off.inputs[0]); off.inputs['Scale'].default_value=37
    add=N('ShaderNodeVectorMath',operation='ADD'); l.new(tc.outputs['Object'],add.inputs[0]); l.new(off.outputs[0],add.inputs[1])
    def mp(along,across):
        s=[across]*3; s['xyz'.index(axis)]=along
        q=N('ShaderNodeMapping',vector_type='POINT'); q.inputs['Scale'].default_value=s; l.new(add.outputs[0],q.inputs[0]); return q.outputs[0]
    def noise(v,sc_,det,rough=.55,dist=0):
        q=N('ShaderNodeTexNoise'); q.inputs['Scale'].default_value=sc_; q.inputs['Detail'].default_value=det; q.inputs['Roughness'].default_value=rough; q.inputs['Distortion'].default_value=dist; l.new(v,q.inputs['Vector']); return q.outputs[0]
    def math_(op,a,b_=None):
        q=N('ShaderNodeMath',operation=op)
        for i,x in enumerate((a,b_)):
            if x is None: continue
            if isinstance(x,(int,float)): q.inputs[i].default_value=x
            else: l.new(x,q.inputs[i])
        return q.outputs[0]
    def ramp(v,a,z):
        q=N('ShaderNodeMapRange'); q.inputs['From Min'].default_value=a; q.inputs['From Max'].default_value=z; q.clamp=True; l.new(v,q.inputs[0]); return q.outputs[0]
    big=noise(mp(.16,1.0),1.3,2,.45,.25)
    # contour lines of a stretched noise field give the arched "cathedral" figure of sawn timber
    rings=math_('ADD',math_('MULTIPLY',math_('SINE',math_('MULTIPLY',big,95)),.5),.5)
    rings=math_('POWER',rings,1.6)
    fib=noise(mp(.35,9),3.2,5,.65); pores=ramp(noise(mp(1.3,42),2.2,3,.6),.57,.72)
    tone=noise(mp(.3,.8),.9,2)
    mixv=math_('ADD',math_('ADD',math_('MULTIPLY',rings,.34),math_('MULTIPLY',ramp(fib,.3,.72),.46)),math_('MULTIPLY',tone,.34))
    mixv=math_('ADD',mixv,math_('MULTIPLY',math_('SUBTRACT',oi.outputs['Random'],.5),.26))
    c=N('ShaderNodeMix',data_type='RGBA'); ci=[i for i in c.inputs if i.type=='RGBA']; l.new(math_('SUBTRACT',mixv,.06),c.inputs[0])
    ci[0].default_value=(*COL[0],1); ci[1].default_value=(*COL[1],1); cout=[x for x in c.outputs if x.type=='RGBA'][0]
    d=N('ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY'); di=[i for i in d.inputs if i.type=='RGBA']; l.new(math_('MULTIPLY',pores,.62 if finish!='painted' else .10),d.inputs[0]); l.new(cout,di[0]); di[1].default_value=(.22,.16,.12,1) if finish!='painted' else (.7,.7,.7,1)
    l.new([x for x in d.outputs if x.type=='RGBA'][0],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=COL[2]; b.inputs['Coat Weight'].default_value=.08; b.inputs['Coat Roughness'].default_value=.3
    bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=.17 if axis=='x' else .3; bp.inputs['Distance'].default_value=.012
    l.new(math_('SUBTRACT',math_('MULTIPLY',fib,.6),pores),bp.inputs['Height']); l.new(bp.outputs[0],b.inputs['Normal'])
    return m
MX,MZ=material('x'),material('z')
def box(x0,x1,y0,y1,z0,z1,m,bev=.02):
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)); o=bpy.context.object
    o.scale=(x1-x0,y1-y0,z1-z0); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    o.data.materials.append(m); v=o.modifiers.new('b','BEVEL'); v.width=bev; v.segments=4
    bpy.ops.object.shade_smooth(); return o
PW=.17  # side post
tiers=range(-2,3) if part!='post' else []
# back boards
n=max(4,round(W/.92)) if part!='post' else 0; bw=W/max(n,1)
for i in range(n): box(-W/2+i*bw,-W/2+(i+1)*bw,D,D+.12,-3*P,3*P+1,MZ,.022)
for s in(-1,1):
    a=s*W/2; b_=s*(W/2-PW); box(min(a,b_),max(a,b_),-.05,D,(-3*P if part!='post' else -12),(3*P+1 if part!='post' else 12),MZ,.03)
for k in tiers: box(-W/2+PW-.01,W/2-PW+.01,0,D+.02,k*P,k*P+T,MX,.028)   # shelf
CROWN=.58
if part=='crown':
    z=0
    box(-W/2-.1,W/2+.1,-.42,D,z,z+1.6,MX,.02)
    for h,(dz,y) in enumerate([(-.07,-.36),(-.12,-.26),(-.18,-.14)]): box(-W/2-.1,W/2+.1,y,D,z+dz,z+.02,MX,.025)
def area(loc,rot,sx,sy,e,col):
    L=bpy.data.lights.new('a','AREA'); L.shape='RECTANGLE'; L.size=sx; L.size_y=sy; L.energy=e; L.color=col
    o=bpy.data.objects.new('a',L); o.location=loc; o.rotation_euler=rot; sc.collection.objects.link(o)
# One sun-like soft key from above and in front keeps every tier lit the same, so they stack.
S=bpy.data.lights.new('s','SUN'); S.energy=3.3; S.angle=math.radians(24); S.color=(1,.93,.82)
so=bpy.data.objects.new('s',S); so.rotation_euler=(math.radians(50),0,math.radians(-9)); sc.collection.objects.link(so)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,.95,.88,1); w.node_tree.nodes['Background'].inputs[1].default_value=.62
cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co
co.rotation_euler=(math.pi/2-TILT,0,0)
# screen height of a point: z*cos + y*sin. The tier image runs from one plank's bottom edge up to the next.
if part=='tier': lo,hh=0,H
elif part=='crown': lo,hh=-.18*math.cos(TILT)-.02,1.45
else: lo,hh=-7,14
up=Vector((0,math.sin(TILT),math.cos(TILT))); fw=Vector((0,math.cos(TILT),-math.sin(TILT)))
co.location=up*(lo+hh/2)-fw*12
if part=='post': W=.17; co.location.x=-2+.085
cam.sensor_fit='HORIZONTAL'; cam.ortho_scale=W; cam.clip_end=200
r=sc.render; r.resolution_x=round(W*100*scale); r.resolution_y=round(hh*100*scale); r.resolution_percentage=100
if r.resolution_y>r.resolution_x: cam.sensor_fit='HORIZONTAL'
r.engine='CYCLES'; sc.cycles.samples=samples; sc.cycles.use_denoising=True; sc.cycles.device='CPU'; sc.cycles.max_bounces=5
sc.view_settings.view_transform='AgX' if finish!='painted' else 'Standard'
try: sc.view_settings.look='AgX - Medium High Contrast' if finish!='painted' else 'None'
except Exception as e: print(e)
r.image_settings.file_format='PNG'; r.filepath=out; bpy.ops.render.render(write_still=True)
