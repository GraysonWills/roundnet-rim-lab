"""Print-flat gauges for the straight outside face of a detached rim, in mm."""
from math import atan, degrees, radians, tan
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZIP_DEFLATED

import cadquery as cq
import numpy as np
import trimesh


def make(angle, work):
    # The underside of the rail sits at y = 0. At y = 10 the face crosses x = 0.
    t = tan(radians(angle))
    dx = 20 * t
    # Clear the extended straight edge all the way to the foot at 31 degrees.
    relief = max(6, 10*t + .5)
    outline = [(-16, -4), (22, -4), (22, 32), (2.5-dx, 32),
               (-dx, 30), (0, 10), (3, 8), (relief, 8), (relief, 0), (-16, 0)]
    blank = cq.Workplane("XY").polyline(outline).close().extrude(4)
    label = cq.Workplane("XY").text(str(angle), 10, 1, font="Arial", kind="bold")
    part = blank.cut(label.translate((10, 20, 3.4))).val()
    assert part.isValid() and len(part.Solids()) == 1
    # Use an independent, flat-bottomed, sloped reference. Verify both the
    # zero-clearance datum and contact at both ends of the sensing edge.
    reference = (cq.Workplane("XY").polyline([(-40, 0), (10*t, 0),
                 (-23*t, 33), (-40, 33)]).close().extrude(4).val())
    name = f"Outside-{angle}"
    step = work / (name + ".step")
    stl = work / (name + ".stl")
    cq.exporters.export(part, str(step))
    cq.exporters.export(part, str(stl), tolerance=.01, angularTolerance=.08)
    read = cq.importers.importStep(str(step)).val()
    assert read.isValid() and len(read.Solids()) == 1
    assert abs(part.Volume() - read.Volume()) < .001
    assert read.intersect(reference).Volume() < 1e-6
    for x, y in [(-12, 0), (0, 10), (-dx/2, 20), (-dx, 30)]:
        assert read.distance(cq.Vertex.makeVertex(x, y, 2)) < 1e-6
    mesh = trimesh.load_mesh(str(stl))
    assert mesh.is_volume and mesh.is_watertight and mesh.body_count == 1
    assert np.allclose(mesh.bounds, [[-16, -4, 0], [22, 32, 4]], atol=.001)
    assert abs(mesh.volume / part.Volume() - 1) < .001
    face = [min(mesh.vertices[np.isclose(mesh.vertices[:, 1], y), 0]) for y in (10, 30)]
    assert abs(degrees(atan((face[0] - face[1]) / 20)) - angle) < .001
    print(name, round(dx, 3), "mm over 20 mm. STEP and STL passed.")


if __name__ == "__main__":
    here = Path(__file__).resolve().parent
    with TemporaryDirectory() as folder:
        work = Path(folder)
        for angle in (20, 24, 28, 31):
            make(angle, work)
        with ZipFile(Path.cwd() / "Premier-slope-tools.zip", "w", ZIP_DEFLATED) as z:
            for path in sorted(work.iterdir()) + [here / "README.md", here / "make.py"]:
                z.write(path, path.name)
