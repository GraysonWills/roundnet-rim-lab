"""Check the saved Blender study in a fresh process at every 120 Hz frame."""
from pathlib import Path
import json
import sys
import bpy
from mathutils import Vector

assert bpy.app.background
args = sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else sys.argv[1:]
for directory in args:
    folder = Path(directory).resolve()
    doc = json.loads((folder / "samples.json").read_text())
    track = json.loads((folder / "track.json").read_text())
    bpy.ops.wm.open_mainfile(filepath=str(folder / "study.blend"), load_ui=False, use_scripts=False)
    scene = bpy.context.scene
    assert not bpy.utils.blend_paths()
    assert scene.render.fps == 120 and scene.frame_end == len(doc["samples"])
    assert "Guide | 145 frames per serve" in bpy.data.actions
    assert not any(o.name.startswith("Attachment") for o in scene.objects)
    rig = scene.objects["Serve controls"]
    side = track["clips"][0]["hand"]
    body = scene.objects["P07"]
    deck = scene.objects["P07Lip"]
    assert scene.objects["Deck"].parent == deck and deck.parent == body
    assert scene.objects["Net"].parent == body
    assert len(scene.objects["Net"].data.shape_keys.key_blocks) > 1
    assert len(scene.objects["Ball"].data.shape_keys.key_blocks) > 1
    assert scene.objects["Hand."+side].data.shape_keys.get("P07skin")
    assert json.loads(body["hardware"])["angle"] == 17
    assert len(rig.data.bones) == 56
    points = {k: scene.objects[k].data.vertices[0].co.copy() for k in
              ("CarrierP", "PremierJaw", "PremierPads", "Deck", "Dial", "Lock")}
    peak = 0.
    for i, s in enumerate(doc["samples"], 1):
        scene.frame_set(i)
        for bone, landmark in (("Forearm", "e"), ("Palm", "w")):
            pose = rig.pose.bones[bone+"."+side]
            peak = max(peak, (pose.head - Vector(s["arm"][landmark])).length)
        assert (scene.objects["Ball"].location - Vector(s["p"])).length < .000001
        assert (body.location - Vector(s["offset"])).length < .000001
        assert abs(body.rotation_euler.y - s["tilt"]) < .000001
        assert abs(deck.location.z - s["lipZ"]) < .000001
        for name, p in points.items():
            assert (scene.objects[name].data.vertices[0].co - p).length == 0
    assert peak < .00001, peak
    print("Verified native", folder.name, scene.frame_end, "frames, max wrist and elbow error (mm)", peak*1000)
