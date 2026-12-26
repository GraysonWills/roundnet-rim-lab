# Roundnet CAD library

[Current files](https://graysonwills.github.io/roundnet-rim-lab/downloads.html) · [Archived versions](https://graysonwills.github.io/roundnet-rim-lab/downloads.html?view=archive) · [Bulk ZIPs](https://github.com/GraysonWills/roundnet-rim-lab/releases/tag/cad-v6)

The library groups designs by what they fit. Revision numbers are local to a design family. Premier P07 and TITAN T03 are the current bench prototypes. The [current Premier rail](https://graysonwills.github.io/roundnet-rim-lab/#rim-premier) has a rounded crest in a 46 × 54 mm envelope. The inside wall leans 7° from vertical and the outside wall leans 31°. The 22 × 29 mm opening is centered 4 mm toward the net from the middle of the base. Its bottom is 5 mm above the underside of the rim. The modeled wall narrows to 0.98 mm by the upper outside corner of this opening. The net, gauge, joints and P07 jaws follow this trial profile. Both slopes and the opening still need physical measurement. The lip adjusts independently. [Compare Premier rim shapes at the same scale](dist/Premier-profile.svg). [Inside gauges including 7°](dist/Premier-inner-tools.zip) and [outside gauges including 31°](dist/Premier-slope-tools.zip) are separate downloads for comparing individual walls. Check the actual rim profile, hook placement, pad compression and loaded cord clearance before fitting.

| Collection | What it contains |
| --- | --- |
| [TITAN T03](dist/cad/roundnet-titan-t03.zip) | Jaw and carrier, frames and hardware references, pin and M4 assemblies for five dial settings |
| [Premier P07](dist/cad/roundnet-premier-p07.zip) | External jaws, pads, hardware, frames and ten dial assemblies. See the [sections](dist/Premier-section.svg) and [build notes](PREMIER.md) |
| [Shared components](dist/cad/roundnet-shared.zip) | Dial, deck, rocker, knob, liner and insert coupon for both families |
| [Profiles and gauges v5](dist/cad/roundnet-sections-v5.zip) | Photo-based rim envelopes, section drawings and small fit checks |
| [Atlas rest](dist/cad/roundnet-storage.zip) | TITAN storage accessory for the Atlas only. Remove before use |
| [Premier net v5](dist/cad/roundnet-premier-net-v5.zip) · [TITAN net](dist/cad/roundnet-titan-net.zip) | Full stock set reconstructions without the lip or ball, as STEP assemblies and GLB previews |
| [Big Ball](dist/cad/roundnet-premier-ball.zip) · [Atlas](dist/cad/roundnet-atlas-ball.zip) | Smooth STEP clearance envelopes, raised-pip STL surfaces and textured GLBs |
| [Design generators v6](dist/cad/roundnet-sources-v6.zip) | Editable Python and JS, profiles, dependencies and build instructions across design families |
| [P06 clamp](dist/cad/roundnet-premier-p06.zip) · [Premier net v4](dist/cad/roundnet-premier-net-v4.zip) · [Gauges v4](dist/cad/roundnet-sections-v4.zip) · [Generators v5](dist/cad/roundnet-sources-v5.zip) | Previous asymmetric trial with a 12° inside wall and 28° outside wall |
| [P05 clamp](dist/cad/roundnet-premier-p05.zip) · [Premier net v3](dist/cad/roundnet-premier-net-v3.zip) · [Gauges v3](dist/cad/roundnet-sections-v3.zip) · [Generators v4](dist/cad/roundnet-sources-v4.zip) | Previous asymmetric trial with a 12° inside wall and 20° outside wall |
| [P04 clamp](dist/cad/roundnet-premier-p04.zip) · [Premier net v2](dist/cad/roundnet-premier-net-v2.zip) · [Gauges v2](dist/cad/roundnet-sections-v2.zip) · [Generators v3](dist/cad/roundnet-sources-v3.zip) | Previous symmetric profile with 16° walls and a centered socket |
| [P03 clamp](dist/cad/roundnet-premier-p03.zip) · [Premier net v1](dist/cad/roundnet-premier-net.zip) · [Earlier gauges](dist/cad/roundnet-sections.zip) · [Earlier generators](dist/cad/roundnet-sources.zip) | First, more upright rail and matching attachments |
| [Earlier Premier R02](dist/cad/roundnet-premier-r02.zip) · [Earlier TITAN R02](dist/cad/roundnet-titan-r02.zip) · [R01](dist/cad/roundnet-fixed-r01.zip) | Historical clip, fixed ramps, fabric patterns and fixture concepts |

## Geometry and scale

Open the STEP assemblies as solid bodies in millimeters. They have no native SOLIDWORKS mates or feature history. GLB coordinates are in meters. Use the print files in millimeters and check orientation, fit, material, clearances and sliced toolpaths. No printer-specific G-code is provided.

Place the Premier v5 gauge with its clipped corner facing the net center, on the 7° side. The opposite side checks the 31° outside wall. The gauge has 1 mm of nominal clearance. Compare gaps along a bare span away from hooks and joints. A loose fit alone cannot establish the production angles.

The net STEP files share the viewer’s [profiles](profiles.json), overall opening, five sectors, support placement, hook layout and cord spacing. Rounded features, cavities and feet are approximations. The STEP bed uses two tangent cord layers, straight perimeter ties and a circular hem. The GLBs follow the detailed lacing in [net-host.js](net-host.js) and omit hidden sockets. Use the STEP files to inspect the hollow sections. The Premier rail and its five seams use the same offset opening, swept along the rim. The continuous opening models clearance only. Actual connector depth and wall thickness remain unknown. The STEP assemblies include overlapping reference envelopes at some attachments. Their mass, fasteners and motion are unsuitable for structural calculations without measured corrections.

The [five-serve Blender scene](BLENDER.md) and [six Serve Lab rigs](serve-lab/rigs/README.md) use P07 at 17°. [Download the animation files](https://github.com/GraysonWills/roundnet-rim-lab/releases/tag/p07-serve-lab) separately from the CAD collections. The STEP assemblies and gauges above are the fit references.

## Rebuild or modify the nets

1. Extract the [design generators](dist/cad/roundnet-sources-v6.zip). From inside `sources-v6`, use an isolated Python 3.12 environment and run `python -m pip install -r requirements.txt`, then `python -B nets/export_sets.py`. The generator reimports both STEP exports and checks the solids, floor and upper envelope. It also checks the profile and offset socket of all five Premier rails and their joints.
2. To rebuild the GLBs from the same ZIP, open `sources-v6/nets` in a terminal and run `npm install --ignore-scripts` and `node export-sets.mjs output` with Node 23.9 or later. Alternatively, use `npm ci` and `node export-sets.mjs output` in the app checkout. The exporter converts millimeters to meters and reimports each result with Three.js.
3. For the Premier gauge and clamp, run `python -B rebuild.py dial sections premier` in `sources-v6`, then `python -B P07/section.py` for the section diagram. These scripts produce files for bench evaluation. The [build notes](PREMIER.md) cover the checks and remaining uncertainties.
4. Keep `sections/profiles.json` and `nets/profiles.json` consistent with the app’s `profiles.json`. Edit both the Python and JavaScript leg and lacing builders when changing their shapes. Recheck the jaw geometry and pad clearance whenever the profile changes.

## Update a release

Each ZIP in [dist/cad](dist/cad) has a top-level folder named for the collection ID, including a README with assembly notes. The [catalog](dist/cad/catalog.json) stores byte lengths, hashes, the raw DEFLATE offset after the local header, compressed size and CRC for each listed member. The browser requests the member range, falls back to slicing the complete collection if ranges are unavailable, inflates the member, and checks its SHA-256. The complete ZIP link remains available without JavaScript.

Assign a new collection ID when superseding a part. Keep the former pack downloadable and set its archived flag. Build separate current and archived ZIPs from the matching collections. Include any shared dependencies required for historical comparison in a clearly labeled subfolder. Update the bulk artifact hashes, versioned release links and individual offsets whenever ZIPs change. Run `node verify-cad.mjs`, check both ZIPs independently and try each download route from a browser before publishing. Keep local paths, personal notes and unrelated files out of public artifacts.
