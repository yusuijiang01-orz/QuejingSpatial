"""Open every USDZ with OpenUSD 26.11 and check the physical placement contract."""
from pathlib import Path
from pxr import Usd, UsdGeom, UsdValidation
registry = UsdValidation.ValidationRegistry()
config = UsdValidation.ValidationContext(registry.GetOrLoadAllValidators())
for variant in ['Floor', 'Tabletop']:
    for layout in ['', 'Blue', 'Green']:
        path = Path('models', variant + layout + '.usdz')
        stage = Usd.Stage.Open(str(path.resolve()))
        root = stage.GetDefaultPrim()
        assert root and UsdGeom.GetStageUpAxis(stage) == 'Y'
        assert UsdGeom.GetStageMetersPerUnit(stage) == 1
        assert bool(root.GetChild('Legs')) == (variant == 'Floor')
        assert all(root.GetChild(name) for name in ('Console','Die0','Die1'))
        for i in range(4):
            assert root.GetChild('Slot'+str(i))
            assert root.GetChild(('FullWall' if layout else 'Wall')+str(i))
        bounds = UsdGeom.BBoxCache(0, ['default']).ComputeWorldBound(root).ComputeAlignedRange()
        assert abs(bounds.GetMin()[1]) < .0001
        assert all(abs(bounds.GetSize()[j]-.964)<.0001 for j in [0,2])
        problems = config.Validate(stage)
        assert not problems, [e.GetMessage() for e in problems]
        print(path.name,'OK')
