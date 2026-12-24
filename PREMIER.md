# Premier Spike P05 external holder

[Download the P05 assembly files](dist/cad/roundnet-premier-p05.zip) · [Shared parts](dist/cad/roundnet-shared.zip) · [Source](dist/cad/roundnet-sources-v4.zip)

[Taper comparison](dist/Premier-profile.svg) · [Fit gauges](dist/cad/roundnet-sections-v3.zip) · [Full net STEP and GLB](dist/cad/roundnet-premier-net-v3.zip)

![Section through clamp and frame](dist/Premier-section.svg)

Open **assemblies/Premier_P05_Pin_17.step** to inspect one assembled module. The white reference rail is an estimate from the viewer. Do not print it with the mount. STEP files hold editable solid bodies in millimeters without native feature history or assembly mates.

P05 replaces the P04 jaws and pad shapes. The dial and deck keep their P04 datums. The clamp spans a wider section of the rail to clear the webbing. Do not mix the two holders. Against the revised rail, the old inner jaw intersects by 27.0 mm³ and the old pads by 616.2 mm³ at the design station. Two jaws meet below the hem. The outer jaw supports the dial, and the inner jaw reaches around the bottom of the rail. Six 1.5 mm pads contact the outside surfaces of the molding. The entire mechanism moves 14 mm radially outward, with no change in height, so the original pivot, root fasteners and deck clear the rail. The local origin is at radius 498.2 mm and at crest height. Positive X points outward, Y runs tangent to the rim, and Z points up.

## How to check the slope

The [replacement rim photos](https://www.premierspike.com/products/replacement-rim) show a broad base, a curved top and a rectangular connector. The profile is based on the standard white rim. We have no measured section for either that rim or the separately listed Worlds edition. Premier Spike’s [declaration for P-SPIKE-001](https://www.sportlaedchen.de/media/5a/fd/f4/1760094316/Premier%20Spike%20Dec%20of%20Conformity_91e26c5222f54e2a68dff9b5ffb019ecc8d05387.pdf?ts=1760094316#page=1) says the company retains CAD drawings. It gives no sidewall angle. [US D1,038,239](https://patents.justia.com/patent/D1038239) belongs to Spikeball and was excluded.

In the manufacturer’s [setup video](https://www.premierspike.com/cdn/shop/videos/c/vp/0c0b4bd6685847be809723fe87f1d72c/0c0b4bd6685847be809723fe87f1d72c.HD-1080p-7.2Mbps-31711345.mp4#t=3.9), the exposed end rotates past the camera at about 4 seconds. The rectangular plug slides into it at 5–6 seconds. The legs attach underneath, near the center of each arc. The webbing then folds over the crown and down to the lower hooks, as seen in the [assembled close-up](https://www.premierspike.com/cdn/shop/files/premier-spike-replacement-leg-539962.jpg?v=1750660419). The [second setup clip](https://www.premierspike.com/cdn/shop/videos/c/vp/8b246bed2bff40d68f06ae752f53376a/8b246bed2bff40d68f06ae752f53376a.HD-1080p-2.5Mbps-31711277.mp4#t=13.6) shows the same joint from above. Neither view is square to the end. The connector alone cannot tell us the wall angle.

P05 uses **12° on the mesh side and 20° on the outside**, measured from vertical. This taper is independent of the dial setting. The crest shifts 2.95 mm toward the mesh. The 46 × 54 mm envelope has a 12.04 mm crown radius and 5 mm bottom corners. A trial 22 × 29 mm opening and mating insert shift 2.25 mm toward the mesh. The opening does not establish wall thickness.

The offset shape fits the projected outline better than the centered 16°/16° trial in five of six comparisons across two frames and three assumed focal lengths. See the [fit data and reproduction script](examples/premier-offset/README.md). A [second view of the bare ring](https://www.premierspike.com/cdn/shop/videos/c/vp/8b246bed2bff40d68f06ae752f53376a/8b246bed2bff40d68f06ae752f53376a.HD-1080p-2.5Mbps-31711277.mp4?v=0#t=25.2) supports testing a steeper outside face. The assumed envelope and camera calibration affect the result.

On a detached segment, mark 10 mm and 30 mm above the flat underside, away from the hooks, joint and leg. Measure the horizontal change on each side separately using a square against the base. P05 narrows from 43.55 to 32.02 mm. The mesh side moves 4.25 mm and the outside moves 7.28 mm over that 20 mm rise. An outside change of 8.90 mm suggests 24°, and 10.63 mm suggests 28°. Calculate each angle as arctan(horizontal change / 20 mm). A square-on end photo with a ruler in the same plane helps check the crown and both sides.

[Download the outside gauges for 20°, 24° and 28°](dist/Premier-slope-tools.zip) · [Printing and measurement instructions](examples/premier-offset/angles/README.md) · [Additional views and numerical comparisons](examples/premier-offset/views/README.md)

## Parts for one prototype

| Part | Quantity | Details |
|---|---:|---|
| CarrierP and PremierJaw | 1 each | Outer and inner jaws, 118 mm across. Bolts and inner and bottom bearings sit at Y −60 and +42 mm. Outer pads sit at Y −63 and +39 mm to clear the lacing. |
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

- The archived clip occupied 5,909.4 mm³ of the modeled wall and 6,311.1 mm³ of the hollow. At the P05 stations the two rigid jaws stand 1.5 mm clear of the rail and the pads touch the mating surfaces.
- The ten STEP assemblies cover both locks and five settings. Checks use the entire filled rail envelope, the hollow separately, bounding boxes for hook stems and tips, pairwise component overlaps and lock withdrawal. The interference threshold is 0.0001 mm³. Deck clearance to the rail is smallest at 32°, about 13.97 mm.
- The moving parts were checked against the new clamp at one-degree intervals with an allowance for movement between samples. The smallest conservative lower bound is 1.22 mm at the rocker.
- The default 2.5 mm lacing was sampled at 0.08 mm spacing. Smallest sampled gaps were 2.42 mm to the frame, 4.98 mm to the outer pad, 5.22 mm to the carrier and 10.09 mm to the deck. In the placement study, a +2 mm shift along the rim left 3.54 mm to the pad. A +6 mm shift left 0.65 mm and at +7 mm the pad overlapped a strand by 0.07 mm. Positive travel follows local +Y. Hook envelopes stayed clear at each 1 mm step from −8 to +8 mm. Lacing phase, tension and movement can erase these clearances. Only one nominal station was checked. Neighboring holders and leg clearance need separate checks.
- Assuming the complete prior module translates outward 14 mm first, exchanging the old carrier and frame for P05 adds an estimated 152.19 g at local (−15.71, −10.44, −64.96) mm. The estimate uses solid densities of 1.27 g/cm³ for the printed parts, 1.10 for pads and 7.8 for metal. Weigh the actual assembly before using its mass for load calculations.

## Regenerate

In the extracted design source collection, run `python -B rebuild.py dial sections premier` from the sources folder to prepare the inputs and build the assemblies. To repeat individual steps, run the commands below in P05 after preparing its inputs. The standalone CAD scripts use CadQuery 2.6.1, NumPy and trimesh. The webbing result is a separate sample from the viewer. Update it when changing the webbing or mount.

    python -B build.py
    python -B assembled.py
    python -B compare.py
    python -B travel.py
    python -B mass.py

The archived Clip_P input is retained for the comparison. The generated viewer.json uses the same local coordinates as the assembled STEP parts.

## Viewer and simulation

After rebuilding the models, run `node premier-assets.mjs /path/to/P05/viewer.json` in the app checkout. Run `npm ci`, `npm run build` and `npm test`. Both designs use the same clocked root nuts. Preserve the two separate radial datums in `dist/mounts.js` and rerun the angle tables and replays if a physical parameter changes.

The regression in `verify-mount.mjs` treats the entire outer rail profile as filled. It checks sampled mesh vertices, pad seating, jaw clearance and the contact offset at all five settings. The CAD generator separately checks solid intersections against the rail, hollow and hook envelopes. The smaller frame and the six pads allow the lacing to pass at the modeled station. Moving the inner jaw to a different opening requires a new clearance check.
