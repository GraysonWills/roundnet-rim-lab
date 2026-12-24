# Editing the serve rig

This export covers Rim & lip. For the six playback rigs in Serve Lab, see [Restoring the player data](serve-lab/README.md#restore-the-player-data).

The rig uses the same [arm and stance model](MOVEMENT.md), [finger controls](HAND.md) and [serve inputs](SERVES.md) as the online player. The stock export uses a right-handed server, a Premier Spike set, a Spikeball Atlas ball and a 17° lip. The serve line is 2.6 m from center, approximately 7 ft from the playable edge.

## Use the player in Blender

- The **GLB** contains the athlete, a shared skin, 53 armature joints and five independent actions. In Blender choose File → Import → glTF 2.0. Set the scene to 120 fps before importing for the same frame numbering. Use the Action Editor or NLA Editor to switch clips. Some glTF readers rename joints or infer end-bone lengths.
- The **Blender scene** includes reference geometry, court guides, the deforming ball and vertical net displacement. Each serve occupies a separate timeline section. Jump to a marker to study a single strike. The transition from one take to the next is an edit. Playback starts on cut contact.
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

For a quick comparison, jump to frame 411 to see the push hit with a broad palm, then to frame 537 for the upward sweep in the Dooley roll. Follow the free leg and torso through frame 575. The first two takes aim at the far edge, the drop aims short and the last two aim 10 cm beyond center. See [Five ways to strike the same toss](TECHNIQUES.md) for the differences in targets and hand motion.

Markers use the closest 120 fps frame. The shell calculation runs at a finer time step. Loop one take by setting the preview range to its frame interval. The GLB actions each start at their own time zero.

## Regenerate

Run from the repository root with the Node version and packages described in [the build guide](ADAPTING.md). Use a new output directory for each export. Repeating the commands replaces files of the same name.

```sh
node examples/export-rig.mjs out all R P T 17
blender --background --factory-startup --python examples/build-rig.py -- out/serve-all.json
```

The arguments after the output directory are action selection (`all`, `cut`, `reverse`, `drop`, `push` or `dooley`), hand, set ID, ball ID and dial stop. P is Premier Spike and T is Spikeball. The first command writes a self-contained GLB and an intermediate JSON file. It also reimports the GLB with Three.js, checks every action and compares six fingertip positions at every frame with the source. The second command creates the native scene from the JSON. A Python environment with the [Blender Python module](https://pypi.org/project/bpy/) can also run `python examples/build-rig.py out/serve-all.json`. The script expects a fresh background process and uses factory settings in memory.

## What is transferred

The [glTF skin](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#skins) uses linear blending, a maximum of four influences per vertex and meter units. The Blender script uses [rest-to-pose transforms](https://docs.blender.org/api/5.0/bpy.types.Bone.html#bpy.types.Bone.convert_local_to_pose), retains the full hand weights and checks fingertip landmarks at timeline markers. These tests measure export fidelity. They cannot establish real player joint motion, finger forces, tissue response or spin accuracy.

The body uses rigidly weighted segments with an articulated finger skin. The web viewer's small jersey and neck stretches are omitted to prevent shear in child joints. The Blender scene samples the simulated ball at 120 fps and uses a material tracking stripe for observing rotation. The frame and hardware are stationary references. Cord displacement is vertical. A sampled frame can miss peak compression. For contact loads and the exact simulated times, inspect Shot studio.
