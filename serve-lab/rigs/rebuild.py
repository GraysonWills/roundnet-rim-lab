"""Rebuild one Serve Lab study from a native source rig and current P07 recordings.

Run with Blender 5.3's bpy in a background process. Never modify the source
scene. GLB preserves the guide armature for runtime retargeting.
"""
from pathlib import Path
import json
import struct
import sys

import bpy
import numpy as np
from mathutils import Vector

assert bpy.app.background
args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:]
src, equipment, dest = map(lambda x: Path(x).resolve(), args[:3])
assert src != dest / "study.blend"
track = json.loads((dest / "track.json").read_text())
doc = json.loads((dest / "samples.json").read_text())
samples = doc["samples"]
cad = json.loads(equipment.read_text())
assert cad["mount"]["id"] == "P07" and cad["mount"]["angle"] == 17
assert cad["mount"]["lock"] == "pin"
assert len(samples) == len(track["frames"])
assert all(x["radius"] == doc["stats"][0]["radius"] for x in doc["stats"])

bpy.ops.wm.open_mainfile(filepath=str(src), load_ui=False, use_scripts=False)
bpy.context.preferences.filepaths.save_version = 0
scene = bpy.context.scene
rig = bpy.data.objects["Serve controls"]
assert scene.render.fps == 120 and len(rig.data.bones) == 56
scene.frame_start = 1
scene.frame_end = len(samples)
scene.frame_set(1)
scene.timeline_markers.clear()
for clip, summary in zip(track["clips"], doc["stats"], strict=True):
    for event, frame in summary["markers"].items():
        scene.timeline_markers.new(clip["name"] + " / " + event, frame=frame)

# Keep the original action in the new file for an idempotent rebuild.
def curves(action):
    for layer in action.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                yield from bag.fcurves


seed = "Guide | 145 frames per serve"
action = bpy.data.actions.get(seed) or rig.animation_data.action
action.use_fake_user = True
action.name = seed
assert action.frame_range.y == samples[-1]["source"]
guide = action.copy()
guide.use_fake_user = False
guide.name = "P07 | guide action"
rig.animation_data.action = guide
# A saved replay retains its last contact pose in otherwise unkeyed channels.
# Start from the rest offsets before evaluating the source action again.
for bone in rig.pose.bones:
    bone.location = (0., 0., 0.)
idx = [s["source"] for s in samples]
for curve in curves(guide):
    values = [curve.evaluate(i) for i in idx]
    curve.keyframe_points.clear()
    curve.keyframe_points.add(len(samples))
    curve.keyframe_points.foreach_set("co", np.column_stack((np.arange(1, len(samples)+1), values)).astype("f").ravel())
    for k in curve.keyframe_points:
        k.interpolation = "LINEAR"
    curve.update()

# Never keep old rail, hooks, clamps, shape keys, ball actions or plate meshes.
for o in list(scene.objects):
    if o.get("P07generated") or o.name.startswith("Attachment") or o.name in ("Ball", "Net", "Premier reference"):
        bpy.data.objects.remove(o, do_unlink=True)
for o in list(scene.objects):
    if o.type == "MESH" and o.data.shape_keys and o.data.shape_keys.get("P07skin"):
        o.shape_key_clear()
bpy.ops.outliner.orphans_purge(do_recursive=True)
collection = bpy.data.collections["Court references"]


def link(name, data, parent=None):
    obj = bpy.data.objects.new(name, data)
    obj["P07generated"] = True
    collection.objects.link(obj)
    if parent:
        obj.parent = parent
    return obj


material = bpy.data.materials.new("P07 | surface")
material.use_nodes = True
shader = material.node_tree.nodes["Principled BSDF"]
color = material.node_tree.nodes.new("ShaderNodeVertexColor")
color.layer_name = "Colors"
material.node_tree.links.new(color.outputs["Color"], shader.inputs["Base Color"])
shader.inputs["Roughness"].default_value = .54


def mesh(name, verts, faces, colors, parent=None):
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts.tolist(), [], faces.tolist())
    data.update()
    data.materials.append(material)
    layer = data.color_attributes.new(name="Colors", type="BYTE_COLOR", domain="POINT")
    layer.data.foreach_set("color", np.column_stack((colors, np.ones(len(verts)))).astype("f").ravel())
    data.polygons.foreach_set("use_smooth", np.ones(len(data.polygons), dtype=bool))
    return link(name, data, parent)


def xyz(a):
    return np.asarray(a, dtype="f").reshape((-1, 3))


def part(item, parent, name=None, weld=True):
    verts, colors = xyz(item["vertices"]), xyz(item["colors"])
    faces = np.asarray(item["indices"]).reshape((-1, 3))
    if weld:
        _, order, table = np.unique(np.column_stack((verts, colors)), axis=0, return_index=True, return_inverse=True)
        verts, colors, faces = verts[order], colors[order], table.ravel()[faces]
    return mesh(name or item["name"], verts, faces, colors, parent)


mount = link("P07", None)
deck = link("P07Lip", None, mount)
for obj in [mount, deck]:
    obj.empty_display_size = .03
for m in cad["meshes"]:
    if not m["joint"]:
        part(m, deck if m["name"].startswith(("Deck", "Rocker")) else mount)
assert len(deck.children) == 6 and "CarrierP" in scene.objects and "PremierJaw" in scene.objects
net = part(cad["restNet"], mount, "Net", weld=False)
rest = xyz(cad["restNet"]["vertices"])
sphere = doc["sphere"]
directions = xyz(sphere["units"])
radius = doc["stats"][0]["radius"]
points = directions * radius
# A contrasting tracking stripe and off-axis dot expose motion at 120 Hz.
colors = np.tile([1., .78, .003], (len(points), 1))
colors[(np.abs(directions[:, 0]) < .077) | (directions[:, 1] > .96)] = [.018, .032, .046]
ball = mesh("Ball", points, np.asarray(sphere["faces"]).reshape((-1, 3)), colors)
ball.rotation_mode = "QUATERNION"


def pulse(o, coords, frame):
    if not o.data.shape_keys:
        o.shape_key_add(name="Basis", from_mix=False)
    key = o.shape_key_add(name=o.name + " " + str(frame), from_mix=False)
    key.data.foreach_set("co", np.ascontiguousarray(coords, dtype="f").ravel())
    for dt, value in ((-1, 0.), (0, 1.), (1, 0.)):
        key.value = value
        key.keyframe_insert("value", frame=frame+dt)


edge = np.clip((.4572 - np.linalg.norm(rest[:, :2], axis=1)) / .034, 0, 1)
for i, s in enumerate(samples, 1):
    mount.location = s["offset"]
    mount.rotation_euler = (0., s["tilt"], 0.)
    mount.keyframe_insert("location", frame=i)
    mount.keyframe_insert("rotation_euler", frame=i)
    deck.location.z = s["lipZ"]
    deck.keyframe_insert("location", frame=i)
    ball.location = s["p"]
    ball.rotation_quaternion = s["q"]
    ball.keyframe_insert("location", frame=i)
    ball.keyframe_insert("rotation_quaternion", frame=i)
    if s.get("skin"):
        pulse(ball, xyz(s["skin"]), i)
    elif s["d"]:
        # Squeeze in the vertical world axis as the ink follows the shell.
        matrix = np.asarray(ball.rotation_quaternion.to_matrix())
        f = 1 - s["d"]
        pulse(ball, points @ matrix.T @ np.diag([f**-.5, f**-.5, f]) @ matrix, i)
    if s["depth"]:
        v = rest.copy()
        r2 = (v[:, 0] + s["x"] - s["p"][0])**2 + (v[:, 1] - s["p"][1])**2
        v[:, 2] -= edge * s["depth"] * np.exp(-.5 * r2 / .108**2)
        pulse(net, v, i)
for d in [ball, mount, deck, ball.data.shape_keys, net.data.shape_keys]:
    if d and d.animation_data:
        for curve in curves(d.animation_data.action):
            for k in curve.keyframe_points:
                k.interpolation = "LINEAR"
scene.frame_set(1)
bpy.context.view_layer.update()
assert np.linalg.norm(mount.location) < 1e-6 and abs(deck.location.z) < 1e-7
assert len(net.data.shape_keys.key_blocks) > 1
scene["readme"] = "P07 | 7 degrees inside, 31 outside. 17 degree pin. Atlas, two fingers. 120 fps. Markers show the toss, strike, release, mesh and landing. Held poses after recovery. Ball, cords and frame use recorded data and do not react to edits."
mount["hardware"] = json.dumps(cad["mount"])
mount["reference"] = "P07 prototype. Both slopes are estimates from vertical."
scene["trials"] = json.dumps(doc["stats"])


def export(path):
    bpy.ops.export_scene.gltf(
        filepath=str(path), export_format="GLB", export_yup=True,
        export_animation_mode="SCENE", export_frame_range=True,
        export_frame_step=1, export_force_sampling=True, export_texcoords=False,
        export_cameras=False, export_lights=False, export_skins=True,
        export_vertex_color="ACTIVE", export_optimize_animation_size=False,
        export_morph_normal=False,
    )

    # glTF skins should be scene roots, preserving all inverse bind matrices.
    raw = path.read_bytes()
    length = struct.unpack_from("<I", raw, 12)[0]
    gltf = json.loads(raw[20:20+length])
    nodes = gltf["nodes"]
    parent = next(i for i, n in enumerate(nodes) if n.get("name") == rig.name)
    group = nodes[parent]
    assert not any(k in group for k in ("matrix", "rotation", "translation", "scale"))
    assert not any(ch["target"].get("node") == parent for a in gltf["animations"] for ch in a["channels"])
    children = group["children"]
    for sc in gltf["scenes"]:
        if parent in sc["nodes"]:
            sc["nodes"] += [k for k in children if "skin" in nodes[k]]
    group["children"] = [k for k in children if "skin" not in nodes[k]]
    root = next(n for n in nodes if n.get("name") == "P07")
    root["extras"] = {"hardware": cad["mount"], "innerDeg": 7, "outerDeg": 31}
    # Blender omits small rigid rotations, even with key optimization disabled.
    # Supply the actual solver samples explicitly at the shared glTF key times.
    assert len(gltf["buffers"]) == 1
    binary = bytearray(raw[28+length:])
    for name, channel, values in [
        ("P07", "rotation", [[0., 0., -np.sin(s["tilt"]/2), np.cos(s["tilt"]/2)] for s in samples]),
        ("P07", "translation", [[s["offset"][0], s["offset"][2], 0.] for s in samples]),
        ("P07Lip", "translation", [[0., s["lipZ"], 0.] for s in samples]),
    ]:
        idx = next(i for i, n in enumerate(nodes) if n.get("name") == name)
        animation = next((a for a in gltf["animations"] if a["name"] == name), None)
        if not animation:
            animation = {"name": name, "channels": [], "samplers": []}
            gltf["animations"].append(animation)
        keys = next(a for a in gltf["animations"] if a["name"] == "Ball")["samplers"][0]["input"]
        assert gltf["accessors"][keys]["count"] == len(values)
        data = np.asarray(values, dtype="<f4").tobytes()
        gltf["bufferViews"].append({"buffer": 0, "byteOffset": len(binary), "byteLength": len(data)})
        binary.extend(data)
        gltf["accessors"].append({"bufferView": len(gltf["bufferViews"])-1, "componentType": 5126,
                                  "count": len(values), "type": "VEC"+str(len(values[0]))})
        target = {"node": idx, "path": channel}
        existing = next((c for c in animation["channels"] if c["target"] == target), None)
        sampler = {"input": keys, "output": len(gltf["accessors"])-1, "interpolation": "LINEAR"}
        if existing:
            animation["samplers"][existing["sampler"]] = sampler
        else:
            animation["channels"].append({"target": target, "sampler": len(animation["samplers"])})
            animation["samplers"].append(sampler)
    if path.name == "standalone.glb":
        # A generic glTF player usually activates just the first animation.
        # Put the ball, rig, shell, net and frame on a single shared clock.
        replay = {"name": "P07 " + dest.name + " Atlas", "channels": [], "samplers": []}
        for clip in gltf["animations"]:
            start = len(replay["samplers"])
            replay["samplers"].extend(clip["samplers"])
            for channel in clip["channels"]:
                channel["sampler"] += start
                replay["channels"].append(channel)
        gltf["animations"] = [replay]
    gltf["buffers"][0]["byteLength"] = len(binary)
    payload = json.dumps(gltf, separators=(",", ":")).encode()
    payload += b" " * (-len(payload) % 4)
    tail = struct.pack("<I", len(binary)) + b"BIN\0" + binary
    path.write_bytes(raw[:8] + struct.pack("<II", len(payload)+len(tail)+20, len(payload)) + b"JSON" + payload + tail)
    print("P07", dest.name, len(samples), "frames", path.name, path.stat().st_size, "bytes")


export(dest / "study.glb")

# Standalone files need the pose that the player's retargeter applies at runtime.
# The guide remains unchanged in the web GLB and as a reusable source action here.
from math import atan2
from mathutils import Matrix, Quaternion


def basis(x, y):
    x = x.normalized()
    y = (y - x.dot(y) * x).normalized()
    return Matrix((x, y, x.cross(y))).transposed()


def transform(p, rotation):
    m = rotation.to_4x4()
    m.translation = Vector(p)
    return m


side = track["clips"][0]["hand"]
suffix = "." + side
bones = rig.data.bones
palm = "Palm" + suffix
palm_bone = bones[palm]
handed = 1 if side == "R" else -1
axis = (bones["Arch.radial" + suffix].tail_local - bones["Arch.ulnar" + suffix].tail_local).normalized()
rest_bend = Quaternion(axis, -handed * atan2(.011, .092))
rest_hand = basis(rest_bend @ (palm_bone.tail_local - palm_bone.head_local), axis)
data = {}
prev = {}
for i, s in enumerate(samples, 1):
    scene.frame_set(i)
    arm = s["arm"]
    matrices = {k: transform(v["p"], Quaternion(v["q"]).normalized().to_matrix())
                for k, v in arm["armPose"].items()}
    forward = Vector(arm["d"])
    across = Vector(arm["a"])
    delta = basis(forward, across) @ rest_hand.inverted()
    wrist = Vector(arm["w"])
    origin = palm_bone.head_local
    for stem in ("Palm", "Arch.radial", "Arch.ulnar"):
        b = bones[stem + suffix]
        matrices[b.name] = transform(wrist + delta @ (b.head_local - origin), delta @ b.matrix_local.to_3x3())
    # Match the pressure model directions while retaining the authored segment lengths.
    for name, chain in zip(("index", "middle", "ring", "little", "thumb"), arm["chains"], strict=True):
        for j in range(3):
            b = bones[name+"."+str(j+1)+suffix]
            base = delta @ (b.tail_local - b.head_local)
            target = Vector(chain[j+1]) - Vector(chain[j])
            orient = base.rotation_difference(target).to_matrix() @ delta
            if not j:
                p = wrist + delta @ (b.head_local - origin)
            else:
                parent = matrices[b.parent.name]
                p = parent @ Vector((0, b.parent.length, 0))
            matrices[b.name] = transform(p, orient @ b.matrix_local.to_3x3())
    for name, world in matrices.items():
        b = bones[name]
        parent = matrices.get(b.parent.name, rig.pose.bones[b.parent.name].matrix)
        local = b.convert_local_to_pose(world, b.matrix_local, parent_matrix=parent,
                                       parent_matrix_local=b.parent.matrix_local, invert=True)
        loc, q, scale = local.decompose()
        assert max(abs(f-1) for f in scale) < 2e-5
        if name in prev and prev[name].dot(q) < 0:
            q.negate()
        prev[name] = q
        data.setdefault(name, []).append((loc, q))

# Replace the moving chains in one pass after collecting all the input poses.
for name, keys in data.items():
    pb = rig.pose.bones[name]
    assert pb.rotation_mode == 'QUATERNION'
    for i, (loc, rotation) in enumerate(keys, 1):
        pb.location, pb.rotation_quaternion = loc, rotation
        pb.keyframe_insert("location", frame=i, group=name)
        pb.keyframe_insert("rotation_quaternion", frame=i, group=name)
guide.name = "P07 | Atlas replay"
for curve in curves(guide):
    for k in curve.keyframe_points:
        k.interpolation = "LINEAR"
scene.frame_set(1)
bpy.context.view_layer.update()

# Seat the authored skin against the deformed shell. Each correction is
# expressed in bind space using the inverse linear-blend transform. These are
# visual contact keys, not another force or spin calculation.
from mathutils.bvhtree import BVHTree

skins = [scene.objects[n + suffix] for n in ("Hand", "index nail", "middle nail", "ring nail", "little nail", "thumb nail")]
for i, s in enumerate(samples, 1):
    if not s.get("skin"):
        continue
    scene.frame_set(i)
    dg = bpy.context.evaluated_depsgraph_get()
    centre = Vector(s["p"])
    surface = ball.evaluated_get(dg)
    verts = [surface.matrix_world @ v.co for v in surface.data.vertices]
    tree = BVHTree.FromPolygons(verts, [p.vertices[:] for p in surface.data.polygons], all_triangles=True)
    transforms = {p.name: np.asarray(p.matrix @ p.bone.matrix_local.inverted())[:3, :3] for p in rig.pose.bones}
    offset = 0.
    for hand in skins:
        assert not hand.modifiers[0].use_deform_preserve_volume
        points = np.empty((len(hand.data.vertices), 3), dtype="f")
        hand.evaluated_get(dg).data.vertices.foreach_get("co", points.ravel())
        basis_points = np.empty_like(points)
        hand.data.vertices.foreach_get("co", basis_points.ravel())
        weights = {g.index: transforms[g.name] for g in hand.vertex_groups if g.name in transforms}
        changed = False
        for j in np.where(np.linalg.norm(points - np.asarray(centre), axis=1) < .078)[0]:
            point = Vector(points[j])
            hit, normal, _, distance = tree.find_nearest(point)
            if (point-hit).dot(normal) >= 0:
                continue
            weighted = [(g.weight, weights[g.group]) for g in hand.data.vertices[j].groups if g.group in weights and g.weight > 0]
            linear = sum(w * m for w, m in weighted) / sum(w for w, _ in weighted)
            basis_points[j] += np.linalg.solve(linear, np.asarray(hit + .0002 * normal - point))
            offset = max(distance, offset)
            changed = True
        if changed:
            pulse(hand, basis_points, i)
    print("Contact", i, "maximum visual skin correction (mm)", round(offset*1000, 3))
for hand in skins:
    if hand.data.shape_keys:
        hand.data.shape_keys["P07skin"] = True
        for fc in curves(hand.data.shape_keys.animation_data.action):
            for key in fc.keyframe_points:
                key.interpolation = "LINEAR"


scene.frame_set(1)
export(dest / "standalone.glb")


scene.frame_set(track["clips"][0]["contact"])
bpy.context.view_layer.objects.active = rig
# Clear old directory bytes as well as the visible workspace path.
scene.render.filepath = "//renders/"
for screen in bpy.data.screens:
    for area in screen.areas:
        for space in area.spaces:
            if space.type == "FILE_BROWSER" and space.params:
                space.params.directory = b"/" * 256
                space.params.directory = b"//"
bpy.ops.wm.save_as_mainfile(filepath=str(dest / "study.blend"), compress=True, relative_remap=False)
