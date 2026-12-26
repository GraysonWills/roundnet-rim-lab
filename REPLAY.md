# Roundnet Rim Lab

Serve `dist` directly. The home page opens the 3D model with the dial demonstration. Choose `#model` for the model or `#flight` for the hand-free Roll simulation. Shot Studio opens on Rim & lip at `studio.html`. Its Hand settings and Full body links open `studio.html?shot=cut` and `motion.html`. Old model bookmarks remain supported. The routes `#rim-titan` and `#rim-premier` show the current reference sections. Use `#titan` for the T03 overlay, `#titan-clamp` for the seated jaws, `#exploded` for the active host and `#titan-rest` for the optional off-court Atlas rest. The nominal hosts use a 457.2 mm opening radius and 203.2 mm top height. Use `#premier` for the P07 overlay and `#premier-clamp` for its seated jaws. P07 keeps the mechanism 14 mm outward from R02 while retaining the original dial axis relative to the carrier. At the single station checked, the smallest modeled cord gaps are 4.92 mm at the outer pad, 5.09 mm at the carrier and 2.90 mm at the frame. Placement, hook position and lacing can change the result. This prototype is for bench tests. T03 replaces the TITAN clip and dial frame, rotates the root nuts by 30° and places six pads against the inferred rail. The minimum sampled cord gap is 0.34 mm. Fit and retention are unverified. The previous R02 files and PDF retain the earlier assumptions.

The visual and physical sections come from `profiles.json`. The shared arc sampler in `rail.js` produces the ends, visible rail surfaces and the contact coordinates in `dist/sections.js`. Rerun `node bundle.mjs` whenever a section, the model, the vectors or the court source changes. Use Node 23 with Three.js 0.180.0 and esbuild 0.25.10 on NODE_PATH. Model the latest product imagery as a reference only. The socket contours, feet, cord paths and hook spacings have no verified dimensions. Adjacent decks in the full view show spacing only.

## Ball detail

Use `#ball-premier` or `#ball-atlas` to compare the two balls with a common orthographic scale. The sizes in `dist/ball-specs.js` come from manufacturer diagrams. The Big Ball uses 108 mm and Atlas uses 4.14 in, converted to 105.156 mm. The full-set view uses the same radius and places a static reference on a net with 3 mm illustrative sag. It does not run an impact solve.

`ball-source.js` constructs a normalized exterior with raised caps inside the stated diameter. The approximate front print follows the same UV coordinates. The reverse has no verified graphic. Pip width, pattern and relief are estimates. The replay and full-set view use a normal map for the grip, keeping the spin and comparison ghost on the same clock. The coupled solver uses the same staggered rows as the detailed 3D skin. The smooth control disables both the normal map and the additional friction term. The historical sweep retains its original 105.04 mm diameter.

Rebuild with `node bundle.mjs`. With Playwright Core also on NODE_PATH, run `node export-balls.mjs output-directory /path/to/chrome` to generate printable STL references in millimeters, embedded-texture GLBs in meters and PNG stills. The PNGs are also served as `dist/Ball-P.png` and `dist/Ball-T.png` for the WebGL fallback. Use `node verify.mjs` and `node verify-impact.mjs` for the sweeps and radius checks. Inspect both ball routes, compare scale at the same zoom, download each model, orbit, switch to the full set and run a shot for each host.

The viewer loads current P07 and T03 meshes over the original shared parts. The archived frames and nuts are excluded. See [P07](PREMIER.md) for its generator. The TITAN file is `dist/titan.bin`. Regenerate it with `node titan-assets.mjs` in the engineering workspace after rebuilding the two reference assemblies under `Review/titan-mount` and `Review/titan-rest`. The separate storage rest never participates in a shot.

## Grip comparisons

Open `./#flight/grip` for a 17° roll-up with zero starting spin. Choose Net, Rim or Lip to see the largest loaded pip count on that surface, or peak force on the smooth control. Choose Rim or open Shot, spin & surface for the inset. Open Spin, forces & court rules for the larger plot. They share one snapshot. Each spin change integrates just the torque of its named contact. Gold indicates the largest estimated local loads within the frame. Select With lip or No lip to change the inspected ball. The comparison table recomputes the opposite surface with the same controls.

The pip law in `dist/grip.js` estimates compression of rotating caps against a support patch. Net weights use the displayed weave spacing, the rim uses an approximate local crown radius, and the lip and ground use a local tangent plane. The caps change the tangential force cap via their share of load. Normal compliance still comes from the overall ball and support models. All coefficients and pip dimensions need calibration. Low slip is below 0.1 m/s. The motion is radial, with forward or reverse spin about the transverse axis. Sidespin and local shell dynamics are excluded in this reduced model. The paired replay now includes optional spin lift.

Run `node verify-grip.mjs` for 8,064 grip and spin cases. Add an existing output folder followed by P or T to write one set of results. Run `node verify-phase.mjs` for initial orientation, mass and timestep comparisons. Run `node verify-impact.mjs DIR smooth` to check the smooth control separately. The load model assumes fixed connections and 321 g for P07 and 303 g for T03. The estimates add the signed change in solid mass to a 170 g reference. The module datum and added mass are defined in `dist/mounts.js`. The coupled model retains the transverse offset of the P07 jaws. The shell solver reduces frame motion to longitudinal displacement, vertical displacement and pitch. Fast Premier line shots at the two steepest detents use a 3.125 μs step to resolve the short contact peak. The historical Rim sweep retains its R02 release data.

## Premier rail revision

The provisional P07 profile uses a 7° slope on the net side and 31° on the outside, both measured from vertical. The crest is 12.940 mm from the inner edge, or 10.060 mm inward of the midpoint of the 46 mm rail. These dimensions describe the model. See [the measurement procedure](PREMIER.md) for how to check them against a real rail.

Roll simulation uses the nearest point on the sampled exterior. The grip patch and deformable shell share a crown radius of 7.868 mm, fitted from samples on both sides of the crest. The outside wall starts 3.816 mm below the top. A fixed sampling depth of 5 mm would reach the straight wall. The shell solver uses the two wall normals and the circular crown, keeping the contact direction continuous at both tangencies. If a custom profile fails the circular fit check, shell contact follows its sampled segments. The [Serve Lab recordings](SERVE-LAB.md) and [Blender reference](BLENDER.md) use one 17° P07 module at +X. Serve Lab clips the deck to the installed sector and records separate mesh, rim and lip contact intervals. Its fitted hand stroke and losses remain study-specific. [Compare the same cut with and without the assembly](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?lab=cut&mode=fly&example=lip).

In the drag-only Premier trial at 10 m/s with zero starting spin, the simulated peak at 10° edged out 9° by 0.021 mm at a 25 μs step, 0.018 mm at 12.5 μs and 0.016 mm at 6.25 μs. Both settings fall below the lowest dial stop. Such small differences are useful for checking that the solver reproduces a run. Their physical significance is unknown.

Halving the integration step preserved all 456 controlled landing classifications and the winning angles. One 12° P07 trial missed the lip and landed short of the inner boundary. At 6 m/s with a −0.5 spin ratio, drag alone gave a 0.982 m landing radius. With the intermediate lift setting it reached 1.003 m, still without lip contact. Neither result qualifies as a success for the lip.

### Comparing all five physical settings

The [five-stop comparison](examples/premier-slope-grid/README.md#all-five-dial-settings) extends the hand study through 32°. The 32° setting gave the greatest in-bounds peak in 21 of 27 Premier groups at both time steps. One group missed the lip throughout. [Download all 270 runs](dist/premier-stops.csv).

### Choosing between 12° and 17°

These are the only physical stops in the 0°–17° sweep. For each set of inputs, compare the highest peak after release among lip contacts that first land beyond 1 m and within 8.5 m. This screens the landing radius only.

- **Premier hand strokes.** At the default step, 17° beat 12° in 26 of 27 groups. One 4.3 m/s TPE stroke with a −0.5 brush cleared the lip at every setting. Among the 26 contacts, the median peak increase over the bare rim was 0.42 m for 12° and 0.57 m for 17°. Including all the virtual angles, 17° ranked first in 20 of 27 Premier groups and 44 of 54 groups across both sets.
- **Premier with prescribed speed and spin.** At the intermediate lift setting, 12° and 17° each won four of the 12 groups. The other four had no eligible contact at either stop. With drag alone, 12° won five and 17° won three.
- **Time-step check.** Among the 24 saved refinements, group 0 changed its highest sampled peak from 17° to 15° and group 3 from 16° to 15° when the integration step was halved. These checks cover just the listed angles in [refinement.csv](dist/refinement.csv).

**The contact rule can reverse an apparent advantage.** The shell solver ignores nearly vertical lip faces. Its first lip segment crosses that cutoff between 14° and 15°. In Premier group 14, a PVC shot at 8 m/s, the default solver predicts a 117 mm drop in peak height across that step. Including the first segment at both angles changes the result to a 60 mm increase. Excluding it at both angles gives a 50 mm increase. The model does not establish whether a physical ramp would produce a comparable change.

| First lip segment in the 27 Premier hand groups | 17° higher | 12° higher | Missed both |
| --- | ---: | ---: | ---: |
| Default | 26 | 0 | 1 |
| Included at both stops | 23 | 3 | 1 |
| Excluded at both stops | 23 | 3 | 1 |

Groups 1, 19, 37 and 42 changed their preferred setting across these assumptions. Twenty-two groups favored 17° in all three comparisons. Actual ball, net and lip measurements are needed to interpret these rankings.

For the sensitivity checks, use separate solver copies. In `dist/soft-physics.js`, change the minimum vertical normal component for the lip alone from 0.03 to −0.01 or 0.085. Leave the rail at 0.03. Call `calculate(group, angle, false)` in `angle-runs.mjs` for 12° and 17° on each Premier group. Check 14° and 15° separately for groups 14, 18, 19 and 42. To repeat the additional time-step checks, create `output/extra` and run `node angle-runs.mjs output/extra 14 12,14,15,16,17` with the default solver. Repeat for groups 18, 19 and 42. Keep these runs separate from the standard 24 refinements.

## Coupled replay

Use `./#flight/boundary` for a 17° fast shot on the court map. The [IRF court rule](https://www.roundnetfederation.org/s/FINAL-IRF-Rulesset_-July-2026-1.pdf#page=2) puts the set at the center of a circle with radius 8.5 m. For an [untouched rally shot](https://www.roundnetfederation.org/s/FINAL-IRF-Rulesset_-July-2026-1.pdf#page=14), the landing must be more than 1 m and at most 8.5 m from that center. The outer limit excludes serves. The calculation compares the unrounded horizontal radius at first ground contact. Line strokes and ball markers are visual aids. No paint width or footprint is assumed. This check only covers the landing. In Shot replay, Custom starts at 32 ft and changes only the outer radius. Reset restores the IRF setting. The deformation view always uses IRF distances.

Use `./#flight` for Roll-up or `./#flight/fast` for a 22° Fast shot. Select Forces to isolate the selected run and jump to peak total vertical ground reaction. The numbered readings are vertical loads including static weight. Arrows project full reaction vectors and the resultant applied by the ball. The common scale is recalculated per pair of shots. Switching With lip / No lip also changes the force table and CSV. Follow, Wide and Rim show both trajectories over the lip model. First-touch rings mark the court measurement. The animation then continues through ground compression to first separation. The traces freeze at their own ends.

- `dist/impact.js` integrates ball motion and spin, a moving rigid frame, five unilateral compliant supports, net deflection, rim and deck contacts, and ball impact on the ground. The solver uses meters, seconds and newtons. The model uses one perfectly secured module. It cannot establish clip fit, release torque, strength or fatigue life.
- `dist/loads.js` pairs the runs, samples the slow-motion timing and exports signed forces. `vectors.js` draws projected arrows. The net renderer interpolates the calculated sag spatially. The net is massless in the solver. There are no individual strand, hook or rim strain results.
- Run `node verify-impact.mjs` or give it an existing output directory to write numerical summaries. It checks geometry, a central drop target, static balance, linear and angular impulse accounting, contact limits, landing and rebound, time resolution, camera data and sensitivity to inputs. For the Fast preset on a firm floor with drag, the 12° and 17° settings should land on opposite sides of the 8.5 m circle on both sets. In the drag-only benchmark, 17° and 22° bracket the custom 32 ft circle.

## Earlier R02 rim sweep

Choose Rim sweep under Shot, spin & surface or `./#flight/line` for the original study. This separate calculation prescribes arrivals and excludes support motion.

### Rim sweep playback and units

- `dist/trajectory.js` projects the R02 release states and returns the pre-contact start in SI units. The original flight path keeps time in seconds and horizontal coordinates and underside height in feet. The 3D renderer converts these to millimeters and adds the physical radius for the center.
- `dist/replay.js` inserts a shared approach at negative times. It assumes a descending speed of 1.25 times the horizontal speed at net contact, 45 mm peak net deflection and a smooth rebound into the existing arrival. This motion illustrates one possible approach. A real net response and any contact with the unmodified frame remain unmeasured. The no-lip path coasts without a frame impulse.
- `dist/spin.json` stores the component of angular velocity about the transverse axis at eight R02 contact samples and release, in rad/s. Each row aligns with the matching shot index. Misses have no contact samples. The rotated print shows this component only.
- The timeline maps the first 40% of the slider to approach and net recovery, the next 20% to lip passage and the final 40% to flight. Both paths use the same physical time. Fixed-speed playback inverts the mapping before advancing the slider. The UI timer includes the approach. Peak height in the comparison refers to the outgoing shot.

### Rim sweep checks

Run `node verify.mjs` from this directory. It also checks the original gravity and drag totals. Rebuild spin samples from the containing engineering project with `.venv/bin/python -B sites/roundnet-dial/spin-source.py`. This checks alignment against every saved release before writing the spin file.

Check the model on both hosts, then choose Rim sweep, play the Roll shot, pause at each contact and toggle between the three views. At 17° the default shot lands 3.74 ft from center without the lip and 6.99 ft with it. On the Near line example, toggling drag should switch the 8.5 m call (27.82 ft with drag and 32.33 ft without). On the Level preset at 17° with a 40 mm gap the two paths should coincide.

## Shot studio

Open `studio.html?lab=cut` for [Serve Lab](SERVE-LAB.md), `studio.html?serve=cut` for the [Rim & lip service-line demonstration](SERVES.md) and `studio.html?shot=side&set=T` for the separate hand editor. The studio supports cut, reverse, drop, top, side and flat hand motions on both sets. The deformation URL redirects with all parameters intact. Angle-study links preserve the fixed short swing and its initial position. The earlier controlled tests stay at `./#flight` and use their own input convention. Build the renderer and [studio worker](soft-worker.js) with `node bundle.mjs` using the same Node and NODE_PATH as above. The module worker in `dist/soft-worker.js` and the page both need HTTP.

Each recipe in `dist/studio-inputs.js` defines the motion of a palm and articulated fingers around a flexible ball. Motion combines the palm-normal approach with two orthogonal brush components and a variable wrist angle. The UI displays wrist travel from nominal strike until rest. The query string and exported inputs use rad/s, with constant angular speed for 9 ms and linear deceleration for 21 ms. Each contact point uses the moving hand’s velocity including the cross product of wrist angular velocity and offset. Integrated contact torque and angular momentum are checked on all three axes. Forward is +X, left +Y, up +Z. RPM components use fixed court axes. For a horizontal +X shot, positive Y spin is topspin and positive Z spin bends the path left. The guides show the current spin vector. Displayed release components are taken at the first unloaded frame following the final hand contact.

In Contact, a fixed distance measures the forward distance to center and a second slider adds lateral offset. The ball gap excludes its radius. A fixed target uses up to four isolated trial contacts to choose yaw and tilt. The actual trajectory has no correction force. A manual swing fixes the hand angles. In either mode, the model warns about possible hand interference and reports the hit the solver actually produced. The stance is a ground reference, with no whole-body dynamics.

The nominal 457.2 mm radius uses 31 cords each way. Programmatic changes to the net parameters vary pitch, area, contact, equivalent braided stiffness and node mass. The 124 original ends connect to a visual hem on estimated hooks. Vertical motion is pinned at the playable edge. The fitted damping multiplier of 4.3 gives a modeled center rebound of 49.9 cm for Premier and 50.0 cm for TITAN. This fit applies only to the new studio. A single drop cannot characterize all motion.

In the automatic distance mode an isolated 58 ms run estimates the flight to the net plane. Translating the hand and ball together targets the selected net position. The actual simulation reruns from rest, including hand contact and approach. The bare control shares the same starting conditions. After clearance the display matches the projected trajectory with constant angular velocity. The shell visually relaxes over 10 ms while the frame stays at its last solved position. The ghost follows the original set on the same clock. Auto slow gives more screen time to contact. Fixed rates and exported times use seconds. Aimed shots can also transition above the set after 28 ms free of contact if the descending path clears a conservative envelope. Unresolved landings are flagged.

The 32 compressed studio replays cover six standard swings plus left and right low cuts for each of four set and ball pairings. The page starts the selected file while the worker and renderer initialize. It skips downloads for custom shots. The codec quantizes only display geometry, stress and pressure. Dynamics and reported spin retain full precision.

During tuning, the page keeps four recent full results and up to twelve bare comparison paths. New edits cancel unfinished requests and calculations. The two workers can stay ready for 60 seconds after completing a job. Each retains at most four ball meshes and four pip layouts. The live solver advances strand motion from the first cord load, including waves after separation. The bare ghost uses `simulate(q, 'path')` with `q.withLip` set to false. It follows the same force calculation and samples the same times. It keeps center coordinates and omits display arrays and peak wall stress. Use the normal full recording for stress analysis.

See [Measure a shot](ADAPTING.md#measure-a-shot) for a browser benchmark and regression checks. Regenerate all affected pairs after changing dynamics, contact geometry or starting recipes. Rebuild after the last replay to refresh the file revisions.

```sh
mkdir -p dist/replays
for id in cut reverse drop top side flat
do
  for host in P T
  do
    node cache-studio.mjs "$host" "$id"
    other=P
    if [ "$host" = P ]; then other=T; fi
    node cache-studio.mjs "$host" "$id" "$other"
  done
done
for host in P T
do
  node cache-studio.mjs "$host" cut R
  node cache-studio.mjs "$host" cut L
  other=P
  if [ "$host" = P ]; then other=T; fi
  node cache-studio.mjs "$host" cut R "$other"
  node cache-studio.mjs "$host" cut L "$other"
done
npm run build
node verify-hand-step.mjs --write
node verify-studio.mjs
node verify-codec.mjs
node verify-air.mjs
node verify.mjs
node check-study.mjs
```

Run `node verify-hand-step.mjs` without the flag to compare the release results to the saved time-step check. Browser checks cover both hosts, each stage including release, one-frame steps, all five display modes, the bare control, the 85 g control, material changes, saved shot, URL replay, CSV export and old study links. These are model consistency tests. The motions are illustrative and cannot recover player RPM from broadcast footage.

The 642-node spherical mesh in `dist/soft-geometry.js` has 1,280 outward triangles and 1,920 unique edges. Each node carries a share of the shell mass and the pips closest to it. `dist/soft-physics.js` integrates a sealed, prestressed membrane with elastic edges, bending, viscous losses and discrete contacts. Air pressure is computed from signed volume change with an exponent of 1.4. The internal volume of the uncompressed shell uses the selected thickness. The ball starts at rest before the 67 hand pads move through their prescribed swing. The palm and digits come from `dist/hand-pads.js`. The 62 intersecting net cords have vertical degrees of freedom and fixed horizontal crossing coordinates. End reactions enter a moving frame with five unilateral foot supports. A table of pad-fixed plate compliance from the deck CAD is scaled by the selected print modulus and combined with the assumed mounting compliance. The panel depicts one pressure or stress value per shell node with interpolation and a square-root color scale. Pressure is visible on both sides. The wall in section view has constant offset thickness.

The experimental material presets are estimates. Hand velocity is a prescribed input. The shot's launch velocity, rotation and deformation emerge from contact. No individual hand tissue strain, in-plane cord slip, local wall thinning, self-collision, part failure, mount retention or spin decay is modeled. At high distortion and near grazing contacts, computed peak loads may be sensitive to discretization. The projection integrates free flight after leaving the set and interpolates the first ground contact within the final time step. It does not predict a second bounce.

Run `node verify-soft.mjs OUTPUT` for both sets and the material / angle matrix. Run `node verify-materials.mjs OUTPUT` to compare matched mass, unchanged wall and stiffness alone. The existing `node verify.mjs` checks the legacy mesh assets and sweep. The output directory is local to the engineering review, outside the public site tree.
To rebuild the stiffness-only comparison data after a solver change, run `node verify-materials.mjs OUTPUT stiffness.json` before `node bundle.mjs`.

## One-degree study

The earlier angle grids remain available as study data. The `angles.html` bookmark now opens Roll simulation. Change the lip angle directly in either simulation. Playback in the paired model starts ahead of the nominal strike, with no hand. The hand experiment re-solves the deforming shell, includes the exact hand release, net entry and set release frames and projects the outbound trajectory after clearing the set. Fixed 12°, 17°, 22°, 27° and 32° holes still define the physical CAD. Other angles are virtual orientations of the curved deck. Moving lock parts are hidden in these states. The historical 4,860-shot sweep remains a separate drag-only experiment with prescribed rim inputs.

The controlled study uses 25 µs steps. The direct call to `run` defaults to zero spin lift to preserve prior comparisons. The paired browser replay and the hand model use the intermediate coefficient by default. `dist/air.js` implements drag and a spin force normal to velocity. Positive pitch spin sends an outward horizontal shot downward. The saturated coefficient is a sensitivity assumption. No brand-specific lift, drag or dynamic shell measurements are available. The shell now uses the complete inertia tensor, subtracts rigid rotation before damping, and removes residual rigid torque from the curvature discretization. The peak of the outgoing ball is measured after final contact. Only the landing radius is used to judge the IRF line.

To reproduce the files in a fresh output directory, run these commands from this project on Node 23. The angular matrices use the same data files as the viewer. Rebuild with `node bundle.mjs` when front-end sources change.

```sh
mkdir -p output/main output/fine
seq 0 53 | xargs -n1 -P6 node angle-runs.mjs output/main
printf '0 14,15,16,17\n3 14,15,16,17\n7 16,17\n10 16,17\n14 16,17\n17 16,17\n25 16,17\n28 16,17\n43 16,17\n46 16,17\n' | xargs -n2 -P2 node angle-runs.mjs output/fine
node verify-angles.mjs output --write
node verify-controlled.mjs --write
node check-study.mjs --write
node verify-air.mjs
```

Omit `--write` to compare the generated tables with the published results. `dist/choices.csv` gives the optima by flight model. The maximin column selects the qualifying contact with the highest worst-case apex across all three air scenarios. In `dist/controlled.csv` columns without a prefix report drag only. The mid and full columns include the spin force from the start. In `dist/hand.csv` the aerodynamic sensitivity columns vary only the flight after clearing the set. The high dent flag marks indentation greater than 55% of the radius and the graze flag marks impulse below 0.01 N·s at the net or lip. These are model diagnostics. The time step study is numerical verification only.
