"""Build the editable FK study in a new Blender background process.

Use after export-rig.mjs. Run from the command line only. No startup or
external assets are loaded. Z points up and X points toward the set.
"""
import json
import sys
from pathlib import Path
import bpy
import numpy as np
from mathutils import Matrix, Vector

if not bpy.app.background:
    raise RuntimeError("Run in a fresh Blender background process.")
args = sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else sys.argv[1:]
src = Path(args[0])
dest = src.with_suffix(".blend")
doc = json.loads(src.read_text())
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = doc["fps"]
scene.unit_settings.system = "METRIC"
scene.view_settings.view_transform = "Standard"
scene.render.engine = "CYCLES"
scene.cycles.samples = 8
scene.world = bpy.data.worlds.new("Studio light")
scene.world.color = (.4, .48, .54)
bpy.context.preferences.filepaths.save_version = 0


def collection(name):
    obj = bpy.data.collections.new(name)
    scene.collection.children.link(obj)
    return obj


def link(group, name, data):
    obj = bpy.data.objects.new(name, data)
    group.objects.link(obj)
    return obj


character = collection("Player")
court = collection("Court references")
mount = doc["mount"]
hardware = collection(f"{mount['id']} | {mount['angle']}° mounted set")
support = link(hardware, "Set " + mount["id"], None)
deck = link(hardware, "Lip response", None)
deck.parent = support
for key, value in mount.items():
    support[key] = value
for obj in [support, deck]:
    obj.empty_display_size = .04
studio = collection("View and lighting")
rig = link(character, "Serve controls", bpy.data.armatures.new("Roundnet athlete"))
rig.data.display_type = "STICK"
rig.show_in_front = True
bpy.context.view_layer.objects.active = rig
rig.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
for b in doc["bones"]:
    eb = rig.data.edit_bones.new(b["name"])
    eb.head = b["head"]
    eb.tail = b["tail"]
    if b["parent"]:
        eb.parent = rig.data.edit_bones[b["parent"]]
    eb.use_deform = b["name"] != "Root"
bpy.ops.object.mode_set(mode="OBJECT")
controls = {k: rig.data.collections.new(k) for k in ("Body", "Left hand", "Right hand")}
for bone in rig.data.bones:
    short = bone.name.split(".")[0]
    hand = short in ("Arch", "index", "middle", "ring", "little", "thumb", "Palm")
    controls[("Left hand" if bone.name.endswith(".L") else "Right hand") if hand else "Body"].assign(bone)
    bone.color.palette = ("THEME03" if hand else "THEME04")
    bone.inherit_scale = "NONE"
rig["reference"] = "Modeled motions. No captured athlete or measured muscle forces."
rig["units"] = "Meters. X points toward the set. Z points up."


def material(name, tint, attribute=False):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*tint, 1)
    mat.use_nodes = True
    tree = mat.node_tree
    shader = tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*tint, 1)
    shader.inputs["Roughness"].default_value = .65
    if attribute:
        node = tree.nodes.new("ShaderNodeVertexColor")
        node.layer_name = "Colors"
        node.location.x -= 240
        tree.links.new(node.outputs["Color"], shader.inputs["Base Color"])
    return mat


def mesh(group, name, coords, triangles, mat, colors=None):
    geom = bpy.data.meshes.new(name)
    geom.from_pydata(coords, [], triangles)
    geom.update()
    if colors is not None:
        tint = geom.color_attributes.new(name="Colors", type="BYTE_COLOR", domain="POINT")
        rgba = np.column_stack((colors, np.ones(len(coords), dtype="f")))
        tint.data.foreach_set("color", rgba.astype("f").ravel())
    geom.materials.append(mat)
    geom.polygons.foreach_set("use_smooth", np.ones(len(geom.polygons), dtype=bool))
    return link(group, name, geom)


surface = material("Surface colors", (.8, .8, .8), True)
for part in doc["meshes"]:
    joint = part["joint"]
    verts = np.asarray(part["vertices"], dtype="f").reshape(-1, 3)
    cols = np.asarray(part["colors"], dtype="f").reshape(-1, 3)
    faces = np.array(part["indices"]).reshape(-1, 3)
    if not joint:
        # The reference set contains many unindexed triangles.
        _, idx, inv = np.unique(np.column_stack((verts, cols)), axis=0,
                                return_index=True, return_inverse=True)
        verts, cols, faces = verts[idx], cols[idx], inv.ravel()[faces]
    obj = mesh(character if joint else hardware, part["name"], verts.tolist(),
               faces.tolist(), surface, cols)
    if not joint:
        obj.parent = deck if part["name"].startswith(("Deck", "Rocker")) else support
        continue
    if "weights" in part:
        groups = {}
        for i, weights in enumerate(part["weights"]):
            for name, weight in weights:
                if name not in groups:
                    groups[name] = obj.vertex_groups.new(name=name)
                groups[name].add([i], weight, "REPLACE")
    else:
        obj.vertex_groups.new(name=joint).add(list(range(len(verts))), 1, "REPLACE")
    obj.parent = rig
    obj.modifiers.new("Skin weights", "ARMATURE").object = rig

frames = []
tests = []
contact = None
for clip in doc["clips"]:
    idx = len(frames)
    label = clip["kind"].capitalize()
    scene.timeline_markers.new(label, frame=idx+1)
    for marker, frame in clip["events"]:
        scene.timeline_markers.new(label+" / "+marker, frame=idx+frame)
        if marker == "Contact" and contact is None:
            contact = idx+frame
    for i in range(len(clip["samples"])):
        sample = clip["samples"][i]
        frames.append(sample)
        tests.append({k: Vector(v[i]) for k, v in clip["targets"].items()})
scene.frame_start = 1
scene.frame_end = len(frames)
scene.frame_set(1)
previous = {}
for i, sample in enumerate(frames, 1):
    state = sample["support"]
    support.location = state["position"]
    support.rotation_euler.y = state["tilt"]
    deck.location.z = state["lipZ"]
    support.keyframe_insert("location", frame=i)
    support.keyframe_insert("rotation_euler", index=1, frame=i)
    deck.keyframe_insert("location", index=2, frame=i)
    matrices = {}
    for b in doc["bones"]:
        name, parent = b["name"], b["parent"]
        bone = rig.data.bones[name]
        delta = Matrix(np.array(sample["pose"][name]).reshape((4, 4)).T.tolist())
        target = delta @ bone.matrix_local
        matrices[name] = target
        if not parent:
            continue
        local = bone.convert_local_to_pose(target, bone.matrix_local,
                    parent_matrix=matrices[parent], parent_matrix_local=bone.parent.matrix_local, invert=True)
        pose = rig.pose.bones[name]
        pos, quat, scale = local.decompose()
        if name in previous and quat.dot(previous[name]) < 0:
            quat.negate()
        previous[name] = quat
        pose.location = pos
        pose.rotation_quaternion = quat
        pose.keyframe_insert("location", frame=i, group=name)
        pose.keyframe_insert("rotation_quaternion", frame=i, group=name)
rig.animation_data.action.name = "Service motions"
support.animation_data.action.name = mount["id"] + " support motion"
deck.animation_data.action.name = "Lip compliance"

# The colored stripe is attached to material vertices so spin is observable.
sphere = doc["sphere"]
units = np.array(sphere["units"]).reshape(-1, 3)
points = np.asarray(frames[0]["shell"]).reshape(-1, 3)
tint = np.tile([.98, .60, .035] if doc["args"][2] == "T" else [.93, .96, 1], (len(points), 1))
tint[(abs(units[:, 1]) < .105) | (units[:, 0] > .94)] = (.015, .055, .1)
ball = mesh(court, "Ball | material tracking stripe", points.tolist(),
            np.array(sphere["indices"]).reshape(-1, 3).tolist(), surface, tint)

# Use the web viewer's actual over/under weave and pinned cord ends.
# Each station's ring tips with the deformed tangent in its own run.
bed = doc["restNet"]
stations = [(p, row[max(0,j-1)], row[min(len(row)-1,j+1)], int(i >= len(doc["runs"])//2))
            for i, row in enumerate(doc["runs"]) for j, p in enumerate(row)]
net_map, before, after, along = np.array(stations).T
xy = np.array(doc["points"])[:, :2]
span = xy[after, along] - xy[before, along]
verts = np.asarray(bed["vertices"]).reshape(len(stations), -1, 3)
height = verts[:, :, 2].mean(axis=1, keepdims=True)
dz = verts[:, :, 2] - height
net = mesh(hardware, "Net | vertical deflection", verts.reshape(-1, 3).tolist(),
           np.array(bed["indices"]).reshape(-1, 3).tolist(), material("Cord", bed["colors"][:3]))
net.parent = support
for obj, path in [(ball, "shell"), (net, "net")]:
    # Absolute shape keys preserve material vertex identity and avoid applying
    # a linear interpolation across the contact to unrelated phases.
    obj.shape_key_add(name="Basis")
    keys = obj.data.shape_keys
    keys.use_relative = False
    for t, f in enumerate(frames, 1):
        xyz = np.asarray(f[path], dtype="f")
        if path == "net":
            if not xyz.any() and t > 1 and not any(frames[t-2][path]):
                keys.keyframe_insert("eval_time", frame=t)
                continue
            slope = ((xyz[after] - xyz[before])/span)[:, None]
            vertical = dz / np.sqrt(1+slope*slope)
            coords = verts.copy()
            coords[:, :, 2] = height + xyz[net_map, None] + vertical
            coords[np.arange(len(stations)), :, along] -= slope*vertical
            xyz = coords.astype("f").ravel()
        key = obj.shape_key_add(name=f"{path} f{t}", from_mix=False)
        key.interpolation = "KEY_LINEAR"
        key.data.foreach_set("co", xyz)
        keys.eval_time = key.frame
        keys.keyframe_insert("eval_time", frame=t)
    keys.animation_data.action.name = path+" deformation"

# The two guides stay independent of the body rig.
floor = mesh(court, "Floor", [[-8,-8,-.003],[8,-8,-.003],[8,8,-.003],[-8,8,-.003]],
             [[0,1,2,3]], material("Court", (.03,.08,.115)))
for radius, name in [(2.6, "Service line"), (1, "No hit zone")]:
    n = 240
    strip = [[d*np.cos(a), d*np.sin(a), 0] for a in np.arange(n)*2*np.pi/n
             for d in (radius-.023, radius)]
    mesh(court, name, strip, [[j,j+1,(j+3)%(2*n),(j+2)%(2*n)] for j in range(0,n*2,2)],
         material(name, (.25,.75,.64)))
cam = link(studio, "Serve camera", bpy.data.cameras.new("Serve camera"))
cam.location = (1.4, -7, 2.2)
focus = Vector((-1.32, .0, .76))
cam.rotation_euler = (focus-cam.location).to_track_quat("-Z", "Y").to_euler()
cam.data.type = "ORTHO"
cam.data.ortho_scale = 4.95
scene.camera = cam
for x, y, watts in [(1,-2,450),(-3,3,330)]:
    light = link(studio, "Softbox", bpy.data.lights.new("Softbox", "AREA"))
    light.location = (x,y,4)
    light.rotation_euler = (focus-light.location).to_track_quat("-Z","Y").to_euler()
    light.data.energy = watts
    light.data.size = 4
scene.render.resolution_x = 1280
scene.render.resolution_y = 720
scene.render.resolution_percentage = 100
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type == "VIEW_3D":
            view = area.spaces.active
            view.shading.color_type = "VERTEX"
            view.region_3d.view_distance = 3.2
            view.region_3d.view_location = focus
            view.region_3d.view_rotation = cam.rotation_euler.to_quaternion()
            view.region_3d.view_perspective = "ORTHO"
            view.overlay.show_extras = False
            view.overlay.show_floor = False

# Validate the keyed transforms, not only the values used to construct them.
error = 0
for f in sorted(set([1, scene.frame_end] + [m.frame for m in scene.timeline_markers])):
    scene.frame_set(f)
    for name, target in tests[f-1].items():
        error = max(error, (rig.pose.bones[name].tail - target).length)
print("Peak marker fingertip error (mm)", error*1000)
assert error < .0001
scene.frame_set(contact)
scene.render.filepath = "//renders/"
for screen in bpy.data.screens:
    for area in screen.areas:
        for space in area.spaces:
            if space.type == "FILE_BROWSER" and space.params:
                space.params.directory = b"/" * 256
                space.params.directory = b"//"
bpy.ops.wm.save_as_mainfile(filepath=str(dest.absolute()), compress=True, relative_remap=False)
print("Saved", dest, len(rig.pose.bones), "bones,", scene.frame_end, "frames")
