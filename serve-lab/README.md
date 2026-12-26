# Editing Serve Lab

[Use the viewer](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?lab=cut) · [Read the shot guide](../SERVE-LAB.md) · [Change the other tools](../ADAPTING.md)

## Make a viewer change

Use Node 23.9.0 and npm at the repository root to reproduce the saved results. Run `npm ci`, then `npm run build` and `npm test`. Serve `dist` over HTTP. A fresh checkout already contains the browser data.

- [studio.html](../dist/studio.html) chooses a single player. A plain visit opens Rim & lip. Use `?lab=cut` to open Serve Lab at 1× speed. Reduced motion starts the player paused. The rim demo still accepts `?serve=cut` and old pose parameters. Hand settings accepts `?shot=cut` or a hand editor hash. Full body uses `motion.html`.
- [studio-tabs.js](../studio-tabs.js) shows two tabs, Rim & lip and Serve Lab. Hand settings and Full body sit under Rim & lip. [studio.js](source/viewer/studio.js) creates the Serve Lab view inside an open shadow root to isolate its controls and styling. The [template](source/viewer/page.html) and [player](source/viewer/player.js) are bundled into `dist/swing-lab.js`. Edit the source and rebuild. The separate `dist/serve-lab.js` bundle powers Rim & lip.
- [data.js](source/viewer/data.js) uses the small [index](../dist/serve-data/index.json) embedded during the build. Each file is a gzip stream served as binary data. Keep the gzip framing intact. Avoid forcing a gzip Content-Encoding header on the binary files. Only the selected rig, track, trial and any distinct comparison baseline are needed. The loader shares in-flight requests, drops stale selections and caches ten recent trials. The initial Atlas cut uses about 6.8 MB of binary data. Selecting a new mesh grip needs no download.
- A [left reverse at the net](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?lab=reverse&ballId=P&hand=L&mode=fly) uses a Premier Spike ball. The defaults are `lab=cut`, `hand=R`, `ballId=T`, `mode=move`, `count=2`, `var=0`, `stroke=1` and `grip=1`. Modes are move, touch and fly. Stroke and grip use 0 for original or 1 for sharp and higher respectively. Spin direction is a view preference and is never saved to the URL. The carried set and angle apply when returning to Rim & lip. Serve Lab uses the P07 set at 17°. The [paired cut](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?lab=cut&mode=fly&example=lip) loads a separate record when `example=lip` is present. Its two releases are identical and it is excluded from the standard counts.

Run `node examples/check-swing.mjs /path/to/chromium http://localhost:8080/` against the served build. For screenshots, pass an output folder as the last argument. Also run `examples/check-serves.mjs`, `examples/check-views.mjs` and `examples/check-body.mjs` with the same browser and base URL when changing navigation.

## Restore the player data

From the repository root, use the following commands to extract the exact published GLB animations, synchronized joint tracks and trial files. This does not require Blender or a separate project folder. The unpacker refuses to overwrite any different existing files. An optional empty destination lets you inspect a second copy.

```sh
node serve-lab/unpack.mjs
cd serve-lab/source
node check.mjs --quick
node test-breaks.mjs --quick
node test-equipment.mjs
node motion-check.mjs
node motion-check.mjs --sharp
node viewer/test-arm.mjs ../models
node viewer/test-hand.mjs
node viewer/test-toss.mjs ../models
```

The six models are in `serve-lab/models`. R and L cover the two cuts. DR and DL are Dooley roll. BR and BL are drop. Each study.glb is a guide for browser retargeting. For standalone animation, download the [baked Blender or GLB files](rigs/README.md). The 120 Hz track.json must match the exported poses and frame ranges. The web player retargets the guide arm and support hand, replaces the original striking hand and ball, and draws the simulated contact history. The separate five-serve Blender file follows the Rim & lip study. Both use the same P07 hardware.

## Change a simulated stroke

[profiles.mjs](source/profiles.mjs) contains two sharp drives and the mesh friction settings. For example, change the fifth drive value, the brushing speed in m/s, to test a different finger sweep. The original four drive arrays live in fit0.json through fit3.json. [motion.js](source/motion.js) interprets normal speed scale, lateral and vertical palm direction offsets, draw and brush speeds, in-plane turn rate, hand tilt, curl rate and wrist bend rate. The optional remaining values are forearm roll rate, offsets across and along the hand, toss duration adjustment and wrist rise. Lengths are meters, time is seconds and angular rates are radians per second.

[contact.mjs](source/contact.mjs) integrates pad pressure, friction and angular impulse over a deformable shell. [model.mjs](source/model.mjs) handles launch and flight. [soft-physics.js](source/physics/soft-physics.js) handles the net. Simulation axes use Z up. For the turn at net contact, forward follows the incoming horizontal velocity and left is up crossed with forward. The camera has no role in calculating the result. See [the comparison table](../SERVE-LAB.md#read-the-results) for the limits of the fitted strokes.

A trial key such as R0T20 means right hand, cut, Atlas, two curling fingers, full motion. Serve numbers 0–3 mean cut, reverse cut, Dooley and drop. T and P select the ball. Motion variants 0–3 mean full, slower arm, less wrist and no curl. Each cut and reverse case includes the original and sharp swings on both mesh settings. A missed shot remains a miss. The spin controls for the standard examples branch at the same descending height.

## Rebuild the data

Work on a branch. From `serve-lab/source` after unpacking, run the following for a full physics change. The first two numeric arguments are a zero-based worker index and a worker count. Existing cases are skipped without `--recompute`. If only a sharp drive changed, the first command can be skipped. The sensitivity test is slower than the quick check.

```sh
node cases.mjs 0 1 --recompute
node breaks.mjs 0 1 --recompute
node check.mjs
node test-breaks.mjs
node test-equipment.mjs
cd ../..
node serve-lab/pack-data.mjs serve-lab output/serve-data
cp serve-lab/source/trials.csv output/serve-data/original-trials.csv
cp serve-lab/source/spin-controls.csv output/serve-data/original-controls.csv
cp serve-lab/source/breaks.csv serve-lab/source/sensitivity.csv output/serve-data/
(cd serve-lab/source && node ../edge.mjs ../../output/serve-data)
```

If a stock stroke, geometry or rig changed, [rebuild the rigs](rigs/README.md) after the numerical checks and before packing. Use a staging copy of the current models and source. Replace its six pairs of study.glb and track.json with the new browser exports. Keep the standalone exports separate.

The packer recomputes a short shell and cord recording around lip contacts from the full solver. Each surface sample stores 642 XYZ offsets and 917 vertical cord offsets in 0.01 mm units. The 13 path fields use seconds, meters and radians in the order time, X, Y, Z, angular velocity XYZ, sag, dent, frame X, frame height, pitch and deck displacement. The reported peak force and impulse for each surface use N and N·s. The controls and paired cut share the same contact conventions. The bare path excludes the assembly, including its inertia. [edge.mjs](edge.mjs) changes the two palm direction inputs only for the additional aimed example and checks it at two integration steps.

Compare the new data in `output/serve-data` with `dist/serve-data`. Review changed turns, grip assumptions and missed shots. Replace the old data directory with the reviewed output as a unit, including its index and five tables. Obsolete binary files will fail [the integrity check](../verify-swing.mjs). Rebuild with `npm run build`, then run `npm test`, `npm run test:extended` and the browser checks. The reference angle thresholds describe these fitted examples. A different experiment needs its own independently chosen validation criteria.
