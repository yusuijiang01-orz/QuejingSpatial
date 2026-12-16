"""Run from the project root after node tools/export.cjs. Requires numpy and usd-core."""
import json, os, base64, tempfile, pathlib
import numpy as np
from pxr import Usd, UsdGeom, UsdShade, UsdUtils, Gf, Sdf, Vt
root=pathlib.Path.cwd()
data=json.loads((root/'tools/geometry.json').read_text())
def unpack(blob,dims=3,dtype='<f4'):
    return np.frombuffer(base64.b64decode(blob),dtype=dtype).reshape(-1,dims).copy()
def material(stage,key,m):
    path='/Quejing/Materials/'+key
    mat=UsdShade.Material.Define(stage,path)
    shader=UsdShade.Shader.Define(stage,path+'/Surface')
    shader.CreateIdAttr('UsdPreviewSurface')
    F=Sdf.ValueTypeNames
    for name,prop in [('roughness','rough'),('metallic','metal'),('opacity','opacity')]:
        shader.CreateInput(name,F.Float).Set(m[prop])
    col=shader.CreateInput('diffuseColor',F.Color3f)
    if m.get('png'):
        fname=key+'.png'
        pathlib.Path(fname).write_bytes(base64.b64decode(m['png']))
        reader=UsdShade.Shader.Define(stage,path+'/UV')
        reader.CreateIdAttr('UsdPrimvarReader_float2')
        reader.CreateInput('varname',F.String).Set('st')
        tex=UsdShade.Shader.Define(stage,path+'/Texture')
        tex.CreateIdAttr('UsdUVTexture')
        tex.CreateInput('file',F.Asset).Set(Sdf.AssetPath('./'+fname))
        tex.CreateInput('sourceColorSpace',F.Token).Set('sRGB')
        tex.CreateInput('st',F.Float2).ConnectToSource(reader.CreateOutput('result',F.Float2))
        col.ConnectToSource(tex.CreateOutput('rgb',F.Float3))
    else:
        col.Set(Gf.Vec3f(*m['color']))
    mat.CreateSurfaceOutput().ConnectToSource(shader.CreateOutput('surface',F.Token))
    return mat
def add(o,parent,stage,materials,mini):
    if mini and o['name']=='Legs':return
    path=parent+'/'+o['name']
    if 'points' in o:
        obj=UsdGeom.Mesh.Define(stage,path)
        points=Vt.Vec3fArray.FromNumpy(unpack(o['points']))
        indices=unpack(o['indices'],1,'<i4').ravel()
        obj.CreatePointsAttr(points)
        obj.CreateFaceVertexIndicesAttr(Vt.IntArray.FromNumpy(indices))
        obj.CreateFaceVertexCountsAttr(Vt.IntArray(len(indices)//3,3))
        obj.CreateNormalsAttr(Vt.Vec3fArray.FromNumpy(unpack(o['normals'])))
        obj.SetNormalsInterpolation('vertex')
        obj.CreateSubdivisionSchemeAttr('none')
        obj.CreateExtentAttr(UsdGeom.PointBased.ComputeExtent(points))
        UsdGeom.PrimvarsAPI(obj).CreatePrimvar('st',Sdf.ValueTypeNames.TexCoord2fArray,'vertex').Set(Vt.Vec2fArray.FromNumpy(unpack(o['uv'],2)))
        UsdShade.MaterialBindingAPI.Apply(obj.GetPrim()).Bind(materials[o['mat']])
    else:
        obj=UsdGeom.Xform.Define(stage,path)
    matrix=list(o['matrix'])
    if mini and parent=='/Quejing':matrix[13]-=data['BASE']
    obj.AddTransformOp().Set(Gf.Matrix4d(*matrix))
    for child in o['children']:add(child,path,stage,materials,mini)
def build(name,mini,deck):
    stage=Usd.Stage.CreateNew(name+'.usdc')
    stage.SetDefaultPrim(UsdGeom.Xform.Define(stage,'/Quejing').GetPrim())
    UsdGeom.SetStageMetersPerUnit(stage,1)
    UsdGeom.SetStageUpAxis(stage,'Y')
    stage.GetDefaultPrim().CreateAttribute('preliminary:anchoring:type',Sdf.ValueTypeNames.Token).Set('plane')
    stage.GetDefaultPrim().CreateAttribute('preliminary:planeAnchoring:alignment',Sdf.ValueTypeNames.Token).Set('horizontal')
    UsdGeom.Scope.Define(stage,'/Quejing/Materials')
    palette=data['mats'].copy()
    objects=data['root']['children']
    if deck:
        objects=[o for o in objects if not o['name'].startswith(('Hand','Wall'))]+data['stacks']
        del palette['FaceInk']
        if deck=='Green':palette['BlueBack']=dict(palette['BlueBack'],color=[.00242,.20864,.11697])
    mats={key:material(stage,key,m) for key,m in palette.items()}
    for o in objects:add(o,'/Quejing',stage,mats,mini)
    stage.GetRootLayer().Save()
    dest=str(root/'models'/(name+'.usdz'))
    assert UsdUtils.CreateNewUsdzPackage(Sdf.AssetPath(name+'.usdc'),dest)
    verify=Usd.Stage.Open(dest)
    extent=UsdGeom.BBoxCache(0,['default']).ComputeWorldBound(verify.GetDefaultPrim()).ComputeAlignedRange()
    assert abs(extent.GetMin()[1])<.0001 and 0.963<extent.GetSize()[0]<.965
    print(name,extent,len(list(verify.Traverse())))
with tempfile.TemporaryDirectory() as tmp:
    os.chdir(tmp)
    try:
        for name,mini in [('Floor',False),('Tabletop',True)]:
            for deck in ('','Green','Blue'):build(name+deck,mini,deck)
    finally:os.chdir(root)

