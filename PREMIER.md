# Premier Spike P07 external holder

[Download the P07 assembly files](dist/cad/roundnet-premier-p07.zip) · [Shared parts](dist/cad/roundnet-shared.zip) · [Source](dist/cad/roundnet-sources-v6.zip)

[Taper comparison](dist/Premier-profile.svg) · [Fit gauges](dist/cad/roundnet-sections-v5.zip) · [Full net STEP and GLB](dist/cad/roundnet-premier-net-v5.zip)

![Section through clamp and frame](dist/Premier-section.svg)

Open **assemblies/Premier_P07_Pin_17.step** to inspect one assembled module. The white reference rail is an estimate from the viewer. Do not print it with the mount. STEP files hold editable solid bodies in millimeters without native feature history or assembly mates.

P07 uses **7° inside and 31° outside**, measured from vertical. Both jaw seats and the matching pads follow the revised slopes. The outer contact patches sit 6 mm lower to give the lacing room. Use the P07 jaw pair and its six pads together. The two jaws meet below the hem. The outer jaw supports the dial. The inner jaw reaches around the bottom of the rail.

The six pads are 1.5 mm thick measured normal to the bearing surfaces. The dial keeps the 14 mm radial offset from R02 and the same pivot height. The local origin is at radius 498.2 mm and at crest height. Positive X points outward, Y runs tangent to the rim, and Z points up.

## How to check the slope

The [replacement rim photos](https://www.premierspike.com/products/replacement-rim) show a broad base, a curved top and a rectangular connector. The profile is based on the standard white rim. We have no measured section for either that rim or the separately listed Worlds edition. Premier Spike’s [declaration for P-SPIKE-001](https://www.sportlaedchen.de/media/5a/fd/f4/1760094316/Premier%20Spike%20Dec%20of%20Conformity_91e26c5222f54e2a68dff9b5ffb019ecc8d05387.pdf?ts=1760094316#page=1) says the company retains CAD drawings. It gives no sidewall angle. [US D1,038,239](https://patents.justia.com/patent/D1038239) belongs to Spikeball and was excluded.

In the manufacturer’s [setup video](https://www.premierspike.com/cdn/shop/videos/c/vp/0c0b4bd6685847be809723fe87f1d72c/0c0b4bd6685847be809723fe87f1d72c.HD-1080p-7.2Mbps-31711345.mp4#t=3.9), the exposed end rotates past the camera at about 4 seconds. The rectangular plug slides into it at 5–6 seconds. The legs attach underneath, near the center of each arc. The webbing then folds over the crown and down to the lower hooks, as seen in the [assembled close-up](https://www.premierspike.com/cdn/shop/files/premier-spike-replacement-leg-539962.jpg?v=1750660419). The [second setup clip](https://www.premierspike.com/cdn/shop/videos/c/vp/8b246bed2bff40d68f06ae752f53376a/8b246bed2bff40d68f06ae752f53376a.HD-1080p-2.5Mbps-31711277.mp4#t=13.6) shows the same joint from above. Neither view is square to the end. The connector alone cannot tell us the wall angle.

The 46 × 54 mm section has 5 mm lower rounds. Its 7.87 mm radius crown peaks 12.94 mm from the inner base edge, 10.06 mm toward the net from center. The assumed 22 × 29 mm socket retains its P06 position, 4 mm toward the mesh from center and 5 mm above the underside. The round upper corners leave just **0.98 mm** of modeled material to the outer face at the closest point. This is an unverified placeholder. Socket extent, reinforcement, material, real wall thickness and load capacity remain unknown.

The angles come from a six-view comparison of 1,200 rounded sections in one-degree steps. Among the 594 profiles that enclosed the trial socket, 7° / 31° had the lowest average robust edge error. The overall winner, 12° / 37°, would cut through the assumed opening by 2.07 mm and has an almost pointed crest. Camera assumptions and the weighting of individual views change these rankings. Measure the actual inner wall and outer wall before relying on the fit.

On a detached segment, hold a square against the innermost point of the lower corner. Measure the horizontal distance to the inner wall at 10, 20, 30 and 40 mm above the flat underside. P07 predicts 0.58, 1.80, 3.03 and 4.26 mm. The corresponding outside setbacks are 2.17, 8.18, 14.19 and 20.20 mm. Section widths at these heights are 43.25, 36.02, 28.78 and 21.54 mm. Unequal changes suggest a curve or change of slope. Check multiple spots clear of tabs and joints. Photograph the end square-on with a ruler in its plane.

[Six-view ranking](examples/premier-slope-grid/README.md) · [Inside measurement drawing](dist/Premier-inner.svg) · [Inside gauges](dist/Premier-inner-tools.zip) · [Outside gauges](dist/Premier-slope-tools.zip)

## Parts for one prototype

| Part | Quantity | Details |
|---|---:|---|
| CarrierP and PremierJaw | 1 each | Outer and inner jaws, 118 mm across. Bolts and inner and bottom bearings sit at Y −60 and +42 mm. Outer pads sit at Y −64 and +38.75 mm and Z −44 to −34 mm to clear the lacing. |
| PremierFrame or PremierFrame_M4 | 1 | Use the version for your lock. These match the R02 frame solids. |
| M5 × 90 hardware | 2 bolts, 4 washers, 2 nuts | Modeled Ø5.6 mm through holes, Ø8.5 × 5 mm heads, Ø10 × Ø5.4 × 1 mm washers and nuts 8 mm across flats and 5 mm thick. Verify actual threads and engagement. |
| PremierPads | 6 | Patterns for compliant material including adhesive. Each bearing has an outer, inner and underside pad. |
| Shared dial and deck | 1 set | Reuse the R02 rocker, hinge, dial, deck, appropriate locking hardware and fasteners. Omit Clip_P. |

For a Bambu fit sample, import the single-part STL or 3MF files at 100% scale in millimeters. Choose one frame. Check layer direction, support, shrinkage, slicer margins and hole sizes. The 3MFs contain geometry only. All four meshes reimported as single watertight solids within a 180 mm cube.

## Bench checks before use

1. Compare the Premier gauge with the actual rail and measure the cords, hook pitch and openings at the intended tension. The reference rail is 46 mm wide and 54 mm deep. Select an unobstructed location away from legs and joints. Test first on a restrained replica.
2. Fit the frame to the outer carrier before installing the rocker. Orient each root nut 30° about its own Z axis from its R02 position, with a flat toward the rail. Apply the pads and align both outer bearings through clear openings. Keep the hem above the bridge and clear of the feet.
3. Seat the other jaw and fit the two bolts from outside. Check the washers, full nut engagement, pad seating and cord freedom as the stops approach. The nominal model has no pad preload at the stops. Stop if a cord is pinched, the rail distorts or the fixture rocks. Revise the seating geometry and pad thickness based on measurements.
4. With the assembly independently supported, check lock withdrawal, re-engagement and deck clearance at 12°, 17°, 22°, 27° and 32°. Physical fit, retention, printing, release loads, fatigue and safety during play remain unverified. Keep this prototype off the playing court.

## Verification and limits

- The archived clip occupied 3,409.1 mm³ of the modeled wall and 5,536.1 mm³ of the hollow. At the P07 stations the two rigid jaws stand 1.5 mm clear of the rail and the pads touch the mating surfaces. The assembly test checks 35 points on each pad across the inside, outside and bottom seats, for 210 locations. It checks both the pad-to-rail and pad-to-jaw interfaces at each point.
- The ten STEP assemblies cover both locks and five settings. Checks use the entire filled rail envelope, the hollow separately, bounding boxes for hook stems and tips, pairwise component overlaps and lock withdrawal. The interference threshold is 0.0001 mm³. Deck clearance to the rail is smallest at 32°, about 21.01 mm.
- The moving parts were checked against the new clamp at one-degree intervals with an allowance for movement between samples. The smallest conservative lower bound is 1.22 mm at the rocker.
- The 2.5 mm lacing was sampled at 0.08 mm spacing. The revised slopes at the old bearing heights left just 0.42 mm to the outer pads. Lowering the outer bearings increased this to 4.92 mm. The smallest sampled gaps to the carrier, frame and deck were 5.09, 2.90 and 17.46 mm. With the fixture shifted in 1 mm steps from −7 to +7 mm along the rim, the modeled hooks and strands stayed clear of the checked parts. At −8 mm the pad overlapped a strand by 0.23 mm. At +8 mm the carrier overlapped one by 0.32 mm. Positive travel follows local +Y. The nominal installation assumes a particular lacing position. Tension, play, placement and different cords can alter these gaps. Neighboring holders and leg clearance need separate checks.
- The moving net bed stayed at least 10.18 mm above the modeled clamp footprint across 7,122 frames of 24 Premier replays. The two opening serves contributed another 635 frames with at least 15.30 mm of vertical separation. These are discrete samples of a virtual net. The check excludes individual loose strands.
- Assuming the complete prior module translates outward 14 mm first, exchanging the original carrier and frame for P07 adds an estimated 151.25 g at local (−15.44, −10.48, −65.30) mm. The estimate uses solid densities of 1.27 g/cm³ for the printed parts, 1.10 for pads and 7.8 for metal. Weigh the actual assembly before using its mass for load calculations.

## Regenerate

In the extracted design source collection, run `python -B rebuild.py dial sections premier` from the sources folder to prepare the inputs and build the assemblies. To repeat individual steps, run the commands below in P07 after preparing its inputs. The standalone CAD scripts use CadQuery 2.6.1, NumPy and trimesh. The webbing result is a separate sample from the viewer. Update it when changing the webbing or mount.

    python -B build.py
    python -B assembled.py
    python -B compare.py
    python -B travel.py
    python -B mass.py
    python -B section.py

The archived Clip_P input is retained for the comparison. The generated viewer.json uses the same local coordinates as the assembled STEP parts.

## Viewer and simulation

After rebuilding the models, run `node premier-assets.mjs /path/to/P07/viewer.json` in the app checkout. Run `npm ci`, `npm run build` and `npm test`. Both designs use the same clocked root nuts. Preserve the two separate radial datums in `dist/mounts.js` and rerun the angle tables and replays if a physical parameter changes.

The regression in `verify-mount.mjs` treats the entire outer rail profile as filled. It checks sampled mesh vertices, pad seating, jaw clearance and the contact offset at all five settings. The CAD generator separately checks solid intersections against the rail, hollow and hook envelopes. The smaller frame and the six pads allow the lacing to pass at the modeled station. Moving the inner jaw to a different opening requires a new clearance check.
