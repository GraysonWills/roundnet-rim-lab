# Adapting Roundnet Rim Lab

Start with the smallest experiment that answers your question. A different weave or ball size needs only a scenario file. A different rim cross-section changes the contact surface, the visible assembly and the checks for fit.

[Run an experiment](#run-an-experiment) · [Read the results](#read-the-results) · [Measure a shot](#measure-a-shot) · [Change a swing](#change-a-swing) · [Change the equipment](#change-the-equipment) · [Rebuild and verify](#rebuild-and-verify)

## Run an experiment

Use Node.js 23.9 or newer. Run the commands from the directory containing [package.json](package.json). Both examples call the live solver directly. They run without a browser, npm packages or saved replay files.

~~~sh
node examples/compare-lip.mjs P
node examples/compare-lip.mjs T
node examples/test-weave.mjs
~~~

### What does the lip change?

[compare-lip.mjs](examples/compare-lip.mjs) places a cut once and runs it on the bare rim and the 17° extension. It checks that both runs have the same release state. This matters because re-aiming each trial could change the incoming shot.

These are reference outputs from Node 23.9. Values are rounded. The apex measures the underside of the ball above ground after it leaves the set. Landing distance is the horizontal radius from court center.

| Host | Release | Bare apex | Lip apex | Bare landing | Lip landing | Peak lip load |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `P` Premier Spike | 657 rpm | 1.310 m | 1.799 m | 3.985 m | 3.885 m | 27.7 N |
| `T` Spikeball TITAN | 664 rpm | 1.496 m | 2.216 m | 3.761 m | 3.255 m | 38.2 N |

For this cut, both modeled shots went higher and landed closer to center with the extension. Expect about 650–670 rpm off the hand and 27.7–38.2 N of peak lip load in these two runs. A different shot can clear the lip entirely. Check the load column before attributing a change to contact.

The optional arguments are host, angle in degrees, preset and striking hand. Try a left-handed topspin shot at 12°.

~~~sh
node examples/compare-lip.mjs P 12 top L
~~~

The available swing keys are `cut`, `reverse`, `top`, `side`, `drop` and `flat`. The command above produced about 433 rpm at release and 8.3 N of peak lip load.

### How does cord count change a rebound?

[test-weave.mjs](examples/test-weave.mjs) creates a hypothetical 110 mm rubber ball and matches the wall to a target mass of 85 g. The rounded 2.19 mm wall produces 85.18 g. It then varies cord count while keeping the active radius, gauge, braid and tension per cord fixed.

| Cords each way | Center rebound above mesh | Peak sag | Peak net load |
| ---: | ---: | ---: | ---: |
| 27 | 51.4 cm | 95.2 mm | 18.0 N |
| 31 | 50.1 cm | 88.7 mm | 18.8 N |
| 35 | 48.9 cm | 83.2 mm | 19.9 N |

These three simulated rebounds span about 49–51 cm. The values check reproducibility for the included parameters. Validate a physical build separately. A useful first measurement is the bottom of the ball at the rebound apex after a centered drop from 1.5 m above the net. Repeat each trial and keep an off-center trial for an independent check.

## Read the results

A studio shot follows four steps.

1. [options(host, ballId)](dist/soft-physics.js) supplies physical defaults.
2. [recipe(id, base)](dist/studio-inputs.js) applies studio settings and a swing.
3. `locate(q)` resolves the initial placement.
4. `simulate(placed, false)` runs contacts and flight without saving the dense animation frames. Use `simulate(placed)` to keep those frames. The final inputs are available as `result.q`.

In the browser, [soft-app.js](soft-app.js) reads controls and shared links, then calls [soft-worker.js](soft-worker.js). The page downloads just the selected replay when the settings match a preset. The worker checks its inputs or runs the same calculation as the examples. [soft-scene.js](soft-scene.js) plays the recorded frames. [air.js](dist/air.js) supplies the drag and spin forces and projects the remaining flight once the ball clears the set.

The ground under the net center is the origin. The hitter faces +X. +Y points to the hitter's left and +Z points up. The active extension sits toward +X. Coordinates stay fixed when a player changes hands.

| Quantity | Meaning and units |
| --- | --- |
| `q.start`, `q.lateral`, `q.height` | Initial ball center in mm. A negative X starts on the hitter's side. The bottom gap in mm is `height - 203.2 - diameter / 2`. |
| `q.speed`, `q.side`, `q.brush` | Prescribed hand speed normal to the palm, across the palm and along its upward tangent, in m/s. |
| `q.pitch`, `q.yaw`, `q.roll`, `q.curl` | Angles in degrees. Positive pitch tilts the strike down. `twist`, `flick` and `body` are rates in rad/s. |
| `strikeStart`, `handExit`, `entry`, `latest` | First hand load, final hand release, first net contact and last release from the set. Positions use meters, speeds m/s and time seconds. |
| `entry.patch` and `netSpot` | Force-weighted XY coordinates at first net load above 0.05 N and at peak net load, respectively. `entry.x` and `entry.y` track the ball center. |
| `spin(state)` | RPM about fixed axes. `twist` uses X, `top` uses Y, `side` uses Z. For a +X shot, positive Y rotation is topspin and positive Z rotation bends flight left. `state.spin` alone gives just the Y component. |
| `stats` and `parts` | Hand, net, rim and lip loads have peaks in N and impulses in N·s. `parts` breaks out hand impulse by contacting region. |
| `frames[i]` | `xyz` and `net` are in mm. `press` is kPa and `stress` is estimated shell stress in MPa. The center coordinates `x, y, z` are in meters. |
| `flight.range` and `range` | The first uses meters. The second uses feet and feeds [landingCall](dist/boundary.js). Pass the unrounded value. |

Check for missing events before using them. A null `flight` means the solve did not establish a clear landing. A nonpositive reading of `handClear` flags possible interference. A landing call covers an untouched rally shot only. The flight projection stops at first ground contact. The model does not predict subsequent bounces, player legality, clamp retention or part failure.

## Measure a shot

With the [local server](#rebuild-and-verify) running, open another terminal at the repository root. Replace the example path with your Chromium or Chrome executable.

~~~sh
node examples/time-studio.mjs /path/to/chrome
~~~

[The timing script](examples/time-studio.mjs) opens Premier Spike with a standard cut, reduces swing speed from 7 to 6.9 m/s, changes the dial from 17° to 22°, returns to 17° and tries a two-inch low hit. The columns estimate milliseconds to the first rendered shot and to the same shot with the bare comparison available. They include browser work. The opening row also includes the 3D setup. After timing the last edit, the script checks that Movement lab renders the court and displays a shot report. For a useful comparison, serve the two revisions on different ports, pass the full studio URL as a second argument, alternate runs and compare medians on the same device.

- **A new swing** requires solving hand contact and the trajectory. Profile [the solver](dist/soft-physics.js) and [shell calculations](dist/shell-kernels.js) if these edits feel slow. Keep the mesh, integration step and summation order fixed when benchmarking a speed change.
- **A dial change** uses the same aim only when no aiming trial approached the rail. The solver calculates a new interaction with the lip. The bare trajectory can be shared if all its initial conditions match.
- **Returning to a recent shot** should recover its frames from memory. [The cache](dist/shot-cache.js) uses the actual ball, equipment, placement and swing. A stance guide is visual. New pressure, spin, fingers or ball settings require a new result.

Run `node verify-cache.mjs` and `node verify-performance.mjs` after changing reuse behavior. The second compares complete and compact trajectories, then transfers the buffers and repeats a shot to check every deformation field. Timings are device-dependent and are kept out of the pass criteria.

## Change a swing

Copy the paired example under `examples/`. Override fields **after** calling `recipe`. To explore a smaller wrist turn, replace the line that builds `q` and compare the release speed and direction of spin.

~~~js
const q=locate({...swing,hand,angle,twist:swing.twist/2});
~~~

On the Premier cut, halving the wrist turn from 32 to 16 rad/s changed the simulated release from 657 to 482 rpm. The components changed differently. Topspin rose from 161 to 245 rpm while sidespin fell from 557 to 401 rpm. The solver mirrors the hand and its angular motion. Keep the same brush and wrist inputs when comparing hands.

Choose the placement method to match what you know.

- **Known swing.** Leave `placement` unset. A trial estimates where to start the hand and ball so the trajectory approaches `aim` and `across`, in mm from center.
- **Known start and target.** Use `placement:'target'`, `distance` and `offset` in mm. The solver varies pitch and yaw before the full run. Compare the requested target to the resulting `entry.patch`. [lowHit](dist/studio-inputs.js) sets a 355.6 mm distance and 50.8 mm bottom gap.
- **Known start and angles.** Use `placement:'manual'`. The adapter sets `start = -distance` and `lateral = offset` and keeps pitch and yaw.

To add a reusable preset, give it a stable key in `presets` in [studio-inputs.js](dist/studio-inputs.js). Copy an existing entry and change one cue at a time. Add an icon path to `shapes` in [soft-app.js](soft-app.js). Review the low-hit roll mapping and preserve old keys used by shared URLs. Include both hosts in the cache rebuild and add a check in [verify-studio.mjs](verify-studio.mjs) for the intended spin direction or speed. The half-step check iterates every preset.

For hand details, [hand-pads.js](dist/hand-pads.js) defines contact spheres and joints, [soft-geometry.js](dist/soft-geometry.js) maps the pose into court coordinates, and [hand-source.js](hand-source.js) bends the visible skin. The touch choices `palm`, `index`, `two`, `fingers` and `cup` select a starting pose. Every digit remains available to touch the ball. Inspect `result.parts` to see what actually happened. See [Movement](MOVEMENT.md) for whole-body motion.

### Spin before the hand arrives

In Shot studio, expand **Spin before contact**. The solver uses three optional rates in rpm. `preTop` rotates about the lateral axis, `preSide` about vertical and `preTwist` about the forward axis. The signs follow the fixed court axes for either hand. In the page, each slider spans −300 to +300 rpm. This is an exploratory range. The shell receives the angular velocity crossed with each point’s offset from the center. Its center starts at rest. The Full body view uses a moving feed with zero initial spin.

For a fixed-swing comparison, choose **Contact → Fix my position & swing freely**. With automatic aim, a change in initial spin can also move the starting point or reorient the hand. In code, call `locate` once, then override the rates on the resulting shot before calling `simulate`. See [verify-incoming.mjs](verify-incoming.mjs) for all four pairings, impulse checks and cache behavior. `spin(result.strikeStart)` measures first touch and `spin(result.handExit)` measures release.

### Serve Lab

Open [Serve Lab](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?lab=cut). The [user guide](SERVE-LAB.md) describes the controls, input assumptions and CSV columns. Use [the developer guide](serve-lab/README.md) to restore the six player rigs, edit the swing and grip profiles or rebuild the shot data. The shot viewer and the other tools exchange equipment and supported serve choices. Each tool calculates its own results.

### Service-line replays

The Rim & lip route `studio.html?serve=cut` loads [serve-app.js](serve-app.js). Use `?serve=reverse&hand=L` or `?serve=drop` for reverse and drop demonstrations. Use `?shot=cut` for the isolated hand editor. The launch inputs and the live full-body editor share [the toss](dist/feed.js), [stroke settings](dist/serve.js) and [the player pose](dist/body-pose.js). The first pass uses wall-clock time. The slow-motion chapters are cropped at the load events in the same recording.

Run `node cache-serves.mjs` after changing the serve or its underlying physics, followed by `npm run build`. Only four default right-hand 17° cuts are precomputed. The worker checks the full input key before reusing a recording. An edited serve uses a fresh solve, and the four most recent results stay in memory. Run `node verify-serves.mjs --all` to exercise both hands and the two sets. The timing of the Blender export is described in [the rig guide](BLENDER.md).

## Change the equipment

Equipment construction parameters are available to scripts. The public interface keeps the set, ball and lip choices and omits the custom equipment editor.

### Ball

1. For a trial size, set `diameter` in mm. Update `height` by half the change in diameter to keep the same bottom gap. For a new material, extend `compounds` in [soft-physics.js](dist/soft-physics.js). Record density in kg/m³, modulus at 20 °C in MPa, temperature coefficient per °C, loss and friction. Pressure uses gauge kPa.
2. Apply the material key **and** its values as in the weave example. Spreading an old options object can carry over PVC coefficients. Use `matchingWall(q)` for matched mass, or set the measured `wall` in mm. Check `properties(q).mass` in kg. The model adds 2 g to the shell.
3. For a new surface, trace [ball-specs.js](dist/ball-specs.js), [grip.js](dist/grip.js), [ball-source.js](ball-source.js) and `shell` in [soft-geometry.js](dist/soft-geometry.js). Diameter includes the pip tips. The solver estimates grip from cap coverage per shell node. It does not resolve the deformation of each pip.
4. Net and ball are independent. In `options(host, ballId)`, the first letter picks the frame, mesh and feet. The optional second letter picks ball size, pip layout and starting wall. P selects Premier Spike and its Big Ball. T selects TITAN and the Atlas. Omitting the ball uses the set’s matching ball. Use `ballFor(q)` and `diameterOf(q)` when reading a saved shot. They also handle old records that only contain `host`.

To try a mixed pair in your own simulation, use `recipe('cut', options('T', 'P'))` as the input to `locate` in the comparison example. To test the opposite pair, use `options('P', 'T')`. In browser links use `ballId` for the model and `ball` for the existing shell material. For example, [put a rubber Big Ball on a TITAN](https://graysonwills.github.io/roundnet-rim-lab/studio.html?set=T&ballId=P&ball=rubber). A named ball selection remains fixed when you swap the net. Match set removes the explicit choice. The static Angles studies retain the original matching pairs.

Run `node verify-pairing.mjs` after changing any defaults and `node verify-cad.mjs` after updating a download. [CAD maintenance](CAD.md) describes the version boundary and archive layout.

### Net

Use [net-specs.js](dist/net-specs.js) for both `netSpec(q)` and `netWeave(q)`. The supported ranges are 23–39 cords each way in odd counts, 425–457.2 mm active radius and 1.5–3.5 mm cord diameter. Center spacing in millimeters is `2 * netRadius / (netCount + 1)`. The active radius can change while the rail stays fixed.

Add a new braid to `netMaterials` with the units documented there. Keep the assumed braid properties separate from the `netLoss` multiplier. Studio recipes use 4.3 for the fitted drop response. A direct solve with the older `options` defaults uses 1. Check the centered drop, then test several offset hits. [net-host.js](net-host.js) draws the wrap and hooks. The dynamic mesh has shared vertical movement at crossings and fixed endpoints. Changing the visual hem alone leaves those mechanics unchanged.

### Rim, feet and extension

For a new host, first measure the rail section, inner radius, installed height, sockets, hook spacing, cord path, hub geometry, feet and mass. Keep measured dimensions and estimates separate. The two included hosts have inferred sections and unresolved fit questions.

1. Define the profile in [profiles.json](profiles.json). Coordinates are radial offsets from `R` and vertical offsets from the top, in mm. Use a closed clockwise outer loop. A two-number instruction ends a straight segment. Four numbers give a point on an arc and its endpoint. Avoid collinear arc points. [rail.js](rail.js) reverses the socket for the hollow section.
2. Add the host to the explicit list in [bundle.mjs](bundle.mjs). Rebuild to generate `dist/sections.js` in meters. Check the section orientation, crown and normals. The Premier shell solver reconstructs a circular crown when the samples and both tangent walls agree within 1 µm. Otherwise it uses the sampled segments. If you change the section, verify both wall slopes, the crest offset and signed clearance against your dimensions in [verify-soft.mjs](verify-soft.mjs). [verify-net.mjs](verify-net.mjs) assumes convex outer sections. A concave rail needs a different clearance test.
3. Audit host selection in [net-host.js](net-host.js), [hardware.js](hardware.js), [model-source.js](model-source.js), [soft-scene.js](soft-scene.js) and the studio controls. Several branches treat any unfamiliar key as one of the original two sets. Add explicit routing and a new test fixture.
4. Review `feetOf` and `deck` in [impact.js](dist/impact.js), plus mass, inertia, contact search bounds and deck compliance in [soft-physics.js](dist/soft-physics.js). Both models assume five feet. A different opening or height also needs updates to solver constants, net limits, rendering and the low-hit conversion. Changing the profile alone cannot relocate the pivot.
5. Inspect wrap clearance and clamp seating through the full angle range. The included assembly meshes are compiled assets. Their original CAD generators are outside this checkout. Use your own measured geometry to evaluate fit and check an unloaded sample before testing impacts. The physical lock positions are 12°, 17°, 22°, 27° and 32°. Intermediate trial angles are simulated orientations.

## Rebuild and verify

The `dist` directory **contains source files**. Keep it intact. The build uses Three.js and esbuild from the lockfile. Playwright Core supports optional browser tooling and requires a browser executable for those tasks.

~~~sh
npm ci
npm run build
python3 -m http.server 8080 --directory dist
~~~

Open [Roll simulation](http://localhost:8080/#flight) to try the hand-free comparison. Run `node examples/check-views.mjs /path/to/chrome http://localhost:8080/` to exercise the three views, mixed equipment, pre-contact spin links, anatomy taps, downloads navigation and the old angle bookmark. Include the trailing slash.

Open [Shot studio](http://localhost:8080/studio.html) over HTTP. The page uses WebGL 2 and module workers. Stop the server with Ctrl+C. [bundle.mjs](bundle.mjs) writes the assembly viewer, sampled section, movement and studio bundles, and the studio worker in `dist`. Edit the worker source in [soft-worker.js](soft-worker.js). Rebuild after shared edits and after regenerating replays. The build fingerprints each studio replay and worker for browser caching.

After changes to physics, placement, geometry or recipes, regenerate affected replays. For a single changed cut on Premier Spike, run the following commands. The last two produce low hits for both hands.

~~~sh
node cache-studio.mjs P cut
node cache-studio.mjs P cut R
node cache-studio.mjs P cut L
~~~

For shared changes, use the [full cache loop](REPLAY.md#shot-studio) and include any new IDs. A standard replay includes the bare control. [replay-codec.js](dist/replay-codec.js) rounds the display fields for storage and preserves scalar results at full precision. Use live frames when integrating the pressure field.

The worker gunzips the `.bin` body itself. Serve these files as raw bytes without an HTTP `Content-Encoding: gzip` header. A missing file, a download exceeding five seconds or a mismatch in the input settings triggers a fresh calculation. Input checks cannot detect a change to the underlying physics if you retained the old files. Regenerate affected replays, run `npm run build` and reload to clear the in-memory results.

~~~sh
npm test
npm run test:extended
~~~

Run `node verify-hand-step.mjs --write` when an intentional change requires an updated release comparison. Review the CSV diff and time-step sensitivity before accepting it. The ordinary check reads the file without rewriting it.

| Question | Focused check |
| --- | --- |
| Do the skin and solver agree on hand motion and contact? | `node verify-hand.mjs` plus a slow-motion visual inspection |
| Does every weave connect to the intended rail? | `node verify-net.mjs` |
| Does aiming reach the requested area on both sets? | `node verify-placement.mjs` |
| Do the cached shots and bare controls retain valid force and flight data? | `node verify-studio.mjs` and `node verify-codec.mjs` |
| Did a change affect the older studies? | `node check-study.mjs` and the [reproduction notes](REPLAY.md#one-degree-study) |

The studio uses a deforming shell. The older controlled model in `dist/impact.js` and original sweep in `dist/replay.js` use different inputs and assumptions. Keep their results labeled separately. When sharing a new experiment, include the resolved options, source revision, units, observed contact sequence and which dimensions came from measurement.
