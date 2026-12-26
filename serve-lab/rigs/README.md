# P07 Serve Lab rigs

[Download the six Blender files](https://github.com/GraysonWills/roundnet-rim-lab/releases/download/p07-serve-lab/serve-lab-blender.zip) · [Download the six standalone GLBs](https://github.com/GraysonWills/roundnet-rim-lab/releases/download/p07-serve-lab/serve-lab-glb.zip) · [Open the player](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?lab=cut)

Each study uses the same Premier Spike P07 set as the [3D model](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/#premier), with 7° inside and 31° outside slopes measured from vertical. One module is installed at +X with a push pin at 17°. Both jaws, pads, fasteners, dial and deck are individual meshes. Select **P07** to inspect the assembly. Select **Serve controls** to edit the 56-bone armature. Work in a copy of the scene.

## Watch a stroke

Use 120 fps. R is right-handed and L is left-handed. The ball is an Atlas with a stripe and dot to track rotation. All takes use two fingers and full motion. The cuts use the sharp swing and higher grip. The player also offers the other grip settings, the Premier ball and other numbers of fingers.

| Folder | Stroke | Frames | Toss | Strike | Net entry | Net exit | Landing |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R or L | Cut | 1–240 | 73 | 81 | 153 | 161 | 240 |
| R or L | Reverse cut | 241–456 | 288 | 321 | 381 | 389 | 456 |
| DR or DL | Dooley roll | 1–203 | 48 | 81 | 128 | 137 | 203 |
| BR or BL | Drop | 1–228 | 48 | 81 | 148 | 156 | 228 |

The pose holds after recovery so you can follow the ball to the ground. Frame 241 starts a separate take. These stock serves hit the mesh. The installed hardware influences the modeled support response even when the ball clears the deck. See [the wider study](../../SERVE-LAB.md) for rim and lip contacts.

The **standalone GLB** contains a single synchronized animation. The **Blender scene** also retains the original body action as `Guide | 145 frames per serve` for regeneration. The **browser data** called `study.glb` has guide joints that Serve Lab retargets during playback. Use `standalone.glb` to watch outside the app.

## Rebuild from the published data

Run these commands at the repository root with Node 23.9.0 and the dependencies from `npm ci`. Use Python with Blender's `bpy` 5.3 and NumPy, or replace `python` with `blender --background --factory-startup --python` and insert `--` immediately after the script name. Use a fresh output directory for each build. The commands below assume you downloaded `serve-lab-blender.zip` into the repository root.

```sh
work=output/serve-lab-p07
mkdir -p "$work"
unzip -q serve-lab-blender.zip -d "$work/native"
node serve-lab/unpack.mjs "$work/input"
node examples/export-rig.mjs "$work/equipment" all R P T 17
node serve-lab/rigs/sample.mjs "$work/input" "$work/replay"
for id in R L DR DL BR BL
do
  python serve-lab/rigs/rebuild.py "$work/native/$id/study.blend" \
    "$work/equipment/serve-all.json" "$work/replay/$id"
done
node serve-lab/rigs/check.mjs "$work/replay"
python serve-lab/rigs/reopen.py "$work/replay/"*
```

To rerun the physics, follow the [Serve Lab regeneration instructions](../README.md#rebuild-the-data) and use the directory containing the new `source/cases`, `source/breaks` and `models` in place of `"$work/input"`. The native seed must retain its original guide action. The export reuses the equipment meshes from [the five-serve rig](../../BLENDER.md). It gets its shots from Serve Lab.

[Sampling](sample.mjs) reads `R0T20` and `R1T20` from the sharp, high-grip records in `source/breaks` and `R2T20` and `R3T20` from `source/cases`. It also reads their left-handed equivalents. The original `frames[].ball` is retained for the toss and hand solver. The new `frames[].p07Ball` follows the recorded ball. The browser uses the original guide landmarks, then applies the active shot and grip at runtime. To update a browser bundle, use only each new `study.glb` and `track.json` in the staging copy of `models` before running the data packer.

## What the checks establish

[The GLB check](check.mjs) compares all frames against the guide or the retargeted arm, checks the ball, frame translation and tilt, and samples displaced cords. [The Blender check](reopen.py) opens each saved scene again and checks the armature, component hierarchy, independent playback and contact keys. These checks measure export accuracy. They cannot validate a physical clamp, joint motion or a player's spin rate.

The recording samples the simulated shell at hand contact. It uses a vertical squeeze during net contact and interpolates the surrounding net shape from the calculated sag. The native hand keeps the authored finger lengths, follows the modeled joint directions and uses local shape keys to seat the skin against the ball. These corrections are visual. The solver still uses the original contact pads. Editing a pose in Blender does not automatically recalculate the shot.
