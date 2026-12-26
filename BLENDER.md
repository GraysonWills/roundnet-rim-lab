# Editing the serve rig

This export covers Rim & lip. For the six separate Serve Lab scenes, see [the P07 downloads and frame guide](serve-lab/rigs/README.md).

The rig uses the same [arm and stance model](MOVEMENT.md), [finger controls](HAND.md) and [serve inputs](SERVES.md) as the online player. The stock export uses a right-handed server, a Premier Spike set, a Spikeball Atlas ball and a 17° lip. The serve line is 2.6 m from center, approximately 7 ft from the playable edge.

[Download the Blender scene](https://graysonwills.github.io/roundnet-rim-lab/rig/roundnet-serves.zip) · [Download the GLB](dist/rig/roundnet-serves.glb) · [Check the P07 section](PREMIER.md)

Both exports include the Premier Spike rim with 7° inside and 31° outside slopes from vertical. The 26 installed parts use the P07 jaws, lowered pads and push-pin lock. The mount sits on the positive X side at a radius of 498.2 mm. The white rail is an estimated exterior with the legs, 60 hooks and 124 wrap strands. Use the CAD files to inspect internal sockets or print parts.

## Use the player in Blender

- The **GLB** contains the athlete, a shared skin, 53 armature joints and five independent actions. Each action includes the movement of the support frame and lip. The crossing cords hold their resting weave. Use the native Blender scene to study ball and cord deformation. In Blender choose File → Import → glTF 2.0. Set the scene to 120 fps before importing for the same frame numbering. Use the Action Editor or NLA Editor to switch clips. Some glTF readers rename joints or infer end-bone lengths.
- The **Blender scene** includes court guides, the deforming ball and vertical net displacement. Expand **P07 | 17° mounted set** in the Outliner to inspect individual parts. **Set P07** moves and tips with the modeled support. **Lip response** carries the deck, rocker and their fasteners. Each serve occupies a separate timeline section. Jump to a marker to study a single strike. The transition from one take to the next is an edit. Playback starts on cut contact.
- Select **Serve controls** and enter Pose Mode. The Body, Left hand and Right hand bone collections let you isolate regions. Rotate UpperArm, Forearm and Palm in sequence. Arch controls affect the palm, and the three linked segments of each digit adjust the fingertip. Right and left refer to the player. The unkeyed Root moves the entire athlete.
- Work in a copy. Key an adjustment using an additive NLA strip, or remove the baked keys over a short interval and replace them. The shell keys and court do not react to edits in Blender. Change the model inputs and re-export for new calculated contacts.

### Stock timeline

| Motion | Blender frames | First touch | Hand release | Net entry |
| --- | --- | --- | --- | --- |
| Cut | 1–108 | 51 | 53 | 77 |
| Reverse cut | 109–217 | 159 | 161 | 186 |
| Drop | 218–360 | 268 | 270 | 320 |
| Push | 361–486 | 411 | 413 | 450 |
| Dooley roll | 487–611 | 537 | 539 | 575 |

To see the lip in action, scrub through frames 78–80 for the cut and 187–189 for the reverse cut. The solver records rim and lip contact in both takes. At the saved frames the largest downward deck displacements are 3.66 mm at frame 79 and 3.42 mm at frame 188. The drop and push miss the hardware. The Dooley roll touches the rim around frame 581 and misses the lip. The first two takes aim at the far edge, the drop aims short and the last two aim 10 cm beyond center. See [Five ways to strike the same toss](TECHNIQUES.md) for the differences in targets and hand motion.

Markers use the closest 120 fps frame. The shell calculation runs at a finer time step. Loop one take by setting the preview range to its frame interval. The GLB actions each start at their own time zero.

## Regenerate

Run from the repository root with the Node version and packages described in [the build guide](ADAPTING.md). Use a new output directory for each export. Repeating the commands replaces files of the same name.

```sh
node examples/export-rig.mjs output/rig all R P T 17
blender --background --factory-startup --python-exit-code 1 --python examples/build-rig.py -- output/rig/serve-all.json
blender --background --factory-startup --python-exit-code 1 --python examples/verify-rig.py -- output/rig/serve-all.json
```

The arguments after the output directory are action selection (`all`, `cut`, `reverse`, `drop`, `push` or `dooley`), hand, set ID, ball ID and dial stop. P is Premier Spike and T is Spikeball. The first command writes a self-contained GLB and an intermediate JSON file. It also reimports the GLB with Three.js, checks the installed triangles and compares support motion, lip displacement and six fingertip positions at every frame with the source. The second command creates the native scene from the JSON. The third reopens it and checks each timeline marker, every hardware triangle and all sampled frames including ball and net coordinates. A Python environment with the [Blender Python module](https://pypi.org/project/bpy/) can also run `python examples/build-rig.py output/rig/serve-all.json` and `python examples/verify-rig.py output/rig/serve-all.json`. Use fresh background processes.

## What is transferred

The [glTF skin](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#skins) uses linear blending, a maximum of four influences per vertex and meter units. The Blender script uses [rest-to-pose transforms](https://docs.blender.org/api/5.0/bpy.types.Bone.html#bpy.types.Bone.convert_local_to_pose), retains the full hand weights and checks fingertip landmarks at timeline markers. These tests measure export fidelity. They cannot establish real player joint motion, finger forces, tissue response or spin accuracy.

The body uses rigidly weighted segments with an articulated finger skin. The web viewer's small jersey and neck stretches are omitted to prevent shear in child joints. The Blender scene samples the simulated ball at 120 fps and uses a material tracking stripe for observing rotation. The net crossings move vertically in the set’s coordinate system. The frame can translate and tilt. The solver approximates deck compliance with one vertical displacement and treats the clamp as rigid. It does not resolve individual bolt loads or clamp failure. A sampled frame can miss peak compression. For contact loads and the exact simulated times, inspect Shot Studio.
