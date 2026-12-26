"""Reopen a native serve export and compare its keyed scene with the solver samples."""
import json
import sys
from pathlib import Path

import bpy
import numpy as np

if not bpy.app.background:
    raise RuntimeError("Run in a fresh Blender background process.")
args = sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else sys.argv[1:]
src = Path(args[0])
data = json.loads(src.read_text())
bpy.ops.wm.open_mainfile(filepath=str(src.with_suffix(".blend").absolute()), use_scripts=False)
scene = bpy.context.scene
objects = bpy.data.objects
rig = objects["Serve controls"]
mount = data["mount"]
support = objects["Set " + mount["id"]]
deck = objects["Lip response"]
assert len(rig.pose.bones) == 53
assert scene.render.fps == data["fps"]
assert deck.parent == support
assert all(support[k] == v for k, v in mount.items())
assert not bpy.utils.blend_paths()


def points(mesh):
    coords = np.empty(len(mesh.vertices)*3, dtype="f")
    mesh.vertices.foreach_get("co", coords)
    return coords.reshape(-1, 3)


def peak(a, b):
    return np.max(np.abs(np.asarray(a) - np.asarray(b)))


# Blender removes duplicated vertices, so compare every triangle corner.
errors = dict(parts=0, frame=0, lip=0, ball=0, net=0, fingertips=0)
parts = [m for m in data["meshes"] if not m["joint"]]
for part in parts:
    obj = objects[part["name"]]
    assert obj.parent == (deck if obj.name.startswith(("Deck", "Rocker")) else support)
    indices = np.empty(len(obj.data.loops), dtype="i")
    obj.data.loops.foreach_get("vertex_index", indices)
    reference = np.array(part["vertices"]).reshape(-1, 3)[part["indices"]]
    errors["parts"] = max(errors["parts"], peak(points(obj.data)[indices], reference))

ball = objects["Ball | material tracking stripe"]
net = objects["Net | vertical deflection"]
assert net.parent == support
graph = bpy.context.evaluated_depsgraph_get()
nodes = np.array([v for row in data["runs"] for v in row])
rest = np.array(data["restNet"]["vertices"]).reshape(len(nodes), -1, 3).mean(axis=1)
f = 0
tilt_error = 0
for clip in data["clips"]:
    name = clip["kind"].capitalize()
    assert scene.timeline_markers[name].frame == f+1
    for mark, i in clip["events"]:
        assert scene.timeline_markers[name+" / "+mark].frame == f+i
    for i, sample in enumerate(clip["samples"]):
        f += 1
        scene.frame_set(f)
        state = sample["support"]
        errors["frame"] = max(errors["frame"], peak(support.location, state["position"]))
        tilt_error = max(tilt_error, abs(support.rotation_euler.y - state["tilt"]))
        errors["lip"] = max(errors["lip"], abs(deck.location.z - state["lipZ"]))
        coords = points(ball.evaluated_get(graph).data)
        errors["ball"] = max(errors["ball"], peak(coords.ravel(), sample["shell"]))
        centers = points(net.evaluated_get(graph).data).reshape(len(nodes), -1, 3).mean(axis=1)
        expected = rest.copy()
        expected[:, 2] += np.array(sample["net"])[nodes]
        errors["net"] = max(errors["net"], peak(centers, expected))
        for finger, targets in clip["targets"].items():
            errors["fingertips"] = max(errors["fingertips"], peak(rig.pose.bones[finger].tail, targets[i]))
assert scene.frame_end == f
print(mount["id"], len(parts), "fixed and moving meshes,", f, "frames")
print("Maximum coordinate errors in mm", {k: float(v*1000) for k,v in errors.items()})
assert max(errors.values()) < .0001 and tilt_error < .000001
