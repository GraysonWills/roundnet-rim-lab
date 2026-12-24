# Roundnet CAD library

[Current files](https://graysonwills.github.io/roundnet-rim-lab/downloads.html) · [Archived versions](https://graysonwills.github.io/roundnet-rim-lab/downloads.html?view=archive) · [Bulk ZIPs](https://github.com/GraysonWills/roundnet-rim-lab/releases/tag/cad-v2)

The library groups designs by what they fit. Revision numbers are local to a design family. Premier P03 and TITAN T03 are the current bench prototypes. The old Premier R02 clip passed through the rail wall. Both R02 clips are in the archive. Check the actual rim profile, hook placement, pad compression and loaded cord clearance before fitting.

| Collection | What it contains |
| --- | --- |
| [TITAN T03](dist/cad/roundnet-titan-t03.zip) | Jaw and carrier, frames and hardware references, pin and M4 assemblies for five dial settings |
| [Premier P03](dist/cad/roundnet-premier-p03.zip) | External jaws, pads, hardware, frames and ten dial assemblies. See the [sections](dist/Premier-section.svg) and [build notes](PREMIER.md) |
| [Shared components](dist/cad/roundnet-shared.zip) | Dial, deck, rocker, knob, liner and insert coupon for both families |
| [Profiles and gauges](dist/cad/roundnet-sections.zip) | Photo-based rim envelopes, section drawings and small fit checks |
| [Atlas rest](dist/cad/roundnet-storage.zip) | TITAN storage accessory for the Atlas only. Remove before use |
| [Premier net](dist/cad/roundnet-premier-net.zip) · [TITAN net](dist/cad/roundnet-titan-net.zip) | Full stock set reconstructions without the lip or ball, as STEP assemblies and GLB previews |
| [Big Ball](dist/cad/roundnet-premier-ball.zip) · [Atlas](dist/cad/roundnet-atlas-ball.zip) | Smooth STEP clearance envelopes, raised-pip STL surfaces and textured GLBs |
| [Design generators](dist/cad/roundnet-sources.zip) | Editable Python and JS, profiles, dependencies and build instructions across design families |
| [Earlier Premier R02](dist/cad/roundnet-premier-r02.zip) · [Earlier TITAN R02](dist/cad/roundnet-titan-r02.zip) · [R01](dist/cad/roundnet-fixed-r01.zip) | Historical clip, fixed ramps, fabric patterns and fixture concepts |

## Geometry and scale

Open the STEP assemblies as solid bodies in millimeters. They have no native SOLIDWORKS mates or feature history. GLB coordinates are in meters. Use the print files in millimeters and check orientation, fit, material, clearances and sliced toolpaths. No printer-specific G-code is provided.

The net STEP files share the viewer’s [profiles](profiles.json), overall opening, five sectors, support placement, hook layout and cord spacing. Rounded features, cavities and feet are approximations. The STEP bed uses two tangent cord layers, straight perimeter ties and a circular hem. The GLBs follow the detailed lacing in [net-host.js](net-host.js). The STEP assemblies include overlapping reference envelopes at some attachments. Their mass, fasteners and motion are unsuitable for structural calculations without measured corrections.

## Rebuild or modify the nets

1. Extract the design generator ZIP. Install its declared dependencies in an isolated Python 3.12 environment. Run `python nets/export_sets.py` from the extracted sources directory with CadQuery 2.6.1 installed. The generator reimports both STEP exports, checks solids and verifies the floor and upper envelope.
2. In the app checkout, run `npm ci` then `node export-sets.mjs output` to regenerate both GLBs. The exporter reads the same frame and weave code used by the viewer, converts millimeters to meters and reimports the result with Three.js.
3. Keep the two copies of profiles.json in sync after any dimensional edits. Change both the Python and JavaScript leg and lacing builders if changing their shapes. Compare the rail gauge with a physical sample before revising the attachment.

## Update a release

Each ZIP in [dist/cad](dist/cad) has a top-level folder named for the collection ID, including a README with assembly notes. The [catalog](dist/cad/catalog.json) stores byte lengths, hashes, the raw DEFLATE offset after the local header, compressed size and CRC for each listed member. The browser requests the member range, falls back to slicing the complete collection if ranges are unavailable, inflates the member, and checks its SHA-256. The complete ZIP link remains available without JavaScript.

Assign a new collection ID when superseding a part. Keep the former pack downloadable and set its archived flag. Build separate current and archived ZIPs from the matching collections. Include any shared dependencies required for historical comparison in a clearly labeled subfolder. Update the bulk artifact hashes, versioned release links and individual offsets whenever ZIPs change. Run `node verify-cad.mjs`, check both ZIPs independently and try each download route from a browser before publishing. Keep local paths, personal notes and unrelated files out of public artifacts.
