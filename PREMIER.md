# Premier Spike P03 external holder

[Download the P03 assembly files](dist/cad/roundnet-premier-p03.zip) · [Shared parts](dist/cad/roundnet-shared.zip) · [Source](dist/cad/roundnet-sources.zip)

![Section through clamp and frame](dist/Premier-section.svg)

Open **assemblies/Premier_P03_Pin_17.step** to inspect one assembled module. The white reference rail is an estimate from the viewer. Do not print it with the mount. STEP files hold editable solid bodies in millimeters without native feature history or assembly mates.

P03 replaces the archived R02 clip. Two jaws meet below the hem. The outer jaw supports the dial, and the inner jaw reaches around the bottom of the rail. Six 1.5 mm pads contact the outside surfaces of the molding. The entire mechanism moves 14 mm radially outward, with no change in height, so the original pivot, root fasteners and deck clear the rail. The local origin is at radius 498.2 mm and at crest height. Positive X points outward, Y runs tangent to the rim, and Z points up.

## Parts for one prototype

| Part | Quantity | Details |
|---|---:|---|
| CarrierP and PremierJaw | 1 each | Outer and inner jaws, 113 mm across. The two bearing stations sit at Y −55 and +42 mm to align with open lacing. |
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

- The archived clip occupied 2,648.9 mm³ of the modeled wall and 11,530.3 mm³ of the hollow. At the P03 stations the two rigid jaws stand 1.5 mm clear of the rail and the pads touch the mating surfaces.
- The ten STEP assemblies cover both locks and five settings. Checks use the entire filled rail envelope, the hollow separately, bounding boxes for hook stems and tips, pairwise component overlaps and lock withdrawal. The interference threshold is 0.0001 mm³. Deck clearance to the rail is smallest at 32°, about 6.04 mm.
- The moving parts were checked against the new clamp at one-degree intervals with an allowance for movement between samples. The smallest conservative lower bound is 1.22 mm at the rocker.
- The default estimated 2.5 mm lacing was sampled at 0.08 mm spacing. The smallest sampled gap is 2.25 mm at a frame and 2.60 mm at the deck. Shifting the clamp by 5 mm along the reference rim left just 0.22 mm of clearance in a separate sample. Lacing phase, cord movement and placement can erase that clearance. Only one nominal station was checked. Neighboring holders and leg clearance need separate checks.
- Assuming the complete prior module translates outward 14 mm first, exchanging the old carrier and frame for P03 adds an estimated 148.14 g at local (−15.67, −7.53, −65.69) mm. The estimate uses solid densities of 1.27 g/cm³ for the printed parts, 1.10 for pads and 7.8 for metal. Weigh the actual assembly before using its mass for load calculations.

## Regenerate

In the extracted design source collection, run `python -B rebuild.py dial sections premier` from the sources folder to prepare the inputs and build the assemblies. To repeat individual steps, run the commands below in P03 after preparing its inputs. The standalone CAD scripts use CadQuery 2.6.1, NumPy and trimesh. The webbing result is a separate sample from the viewer. Update it when changing the webbing or mount.

    python -B build.py
    python -B assembled.py
    python -B compare.py
    python -B travel.py
    python -B mass.py

The archived Clip_P input is retained for the comparison. The generated viewer.json uses the same local coordinates as the assembled STEP parts.

## Viewer and simulation

After rebuilding the models, run `node premier-assets.mjs /path/to/P03/viewer.json` in the app checkout. Run `npm ci`, `npm run build` and `npm test`. Both designs use the same clocked root nuts. Preserve the two separate radial datums in `dist/mounts.js` and rerun the angle tables and replays if a physical parameter changes.

The regression in `verify-mount.mjs` treats the entire outer rail profile as filled. It checks sampled mesh vertices, pad seating, jaw clearance and the contact offset at all five settings. The CAD generator separately checks solid intersections against the rail, hollow and hook envelopes. The smaller frame and the six pads allow the lacing to pass at the modeled station. Moving the inner jaw to a different opening requires a new clearance check.
