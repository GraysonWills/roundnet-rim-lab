# Earlier P05 study · Does the Premier Spike rail lean?

**Superseded.** The initial outdoor trace missed shadowed plastic and blue lettering in the lower right. See the [corrected P06 measurements](../premier-inner/README.md) before interpreting the older estimates below.

The [assembly footage](https://www.premierspike.com/cdn/shop/videos/c/vp/0c0b4bd6685847be809723fe87f1d72c/0c0b4bd6685847be809723fe87f1d72c.HD-1080p-7.2Mbps-31711345.mp4?v=0#t=7.85) favors the crown leaning toward the mesh. A **12° inside / 20° outside** section fits five of six comparisons better than the centered 16°/16° section. Its robust cost decreases by 2.7–8.7% in those five comparisons and increases by 0.5% in the sixth. The mirror-image 20°/12° variant fits worse than 16°/16° in all six comparisons. Larger inward shifts improve several fits and worsen others. These two uncalibrated views suggest a direction for the lean but do not establish dimensions, exact angles or a physical fit.

## Could the outside be steeper?

The [additional views and numerical comparisons](views/README.md) test 24° and 28° with the inside fixed at 12°. Both improve the projected fit at the assumed size. A change of overall dimensions can have an even larger effect. Compare a bare rail with [three outside gauges](angles/README.md) before revising the clamp.

## Geometry

The radial coordinate x increases **outward**, from x = 0 mm at the inner base radius 457.2 mm to x = 46 mm at the outside. Height increases from 0 mm at the bottom to 54 mm at the crest. Subtract 54 mm to convert to the viewer’s vertical coordinates. Both lower corners have 5 mm radii. The first angle is the mesh-facing inner wall’s inclination from vertical. That face moves outward as it rises. The second is the outer wall’s inclination from vertical. It moves inward as it rises. Their mean is held at 16°. The circular crown is tangent to both faces and its top edge lies at the chosen crest height.

| Inner/outer angles | Crest x (mm) | Offset from center (mm) | Crown radius (mm) |
|---|---:|---:|---:|
| 4°/28° | 13.871 | -9.129 | 11.214 |
| 8°/24° | 17.037 | -5.963 | 11.734 |
| 12°/20° | 20.055 | -2.945 | 12.042 |
| 16°/16° | 23.000 | +0.000 | 12.144 |
| 20°/12° | 25.945 | +2.945 | 12.042 |
| 24°/8° | 28.963 | +5.963 | 11.734 |
| 28°/4° | 32.129 | +9.129 | 11.214 |

## Mean robust cost per sampled edge

Lower values indicate a better fit to the observed silhouettes under these assumptions. Each fit solves for a separate camera pose. The same two frames appear at all focal lengths. These are six comparisons across camera assumptions, not independent observations. Width, depth, lower corner radii, exposure, obscured edges and unmodeled lens distortion could affect the result.

| View | Focal (px) | 4°/28° | 8°/24° | 12°/20° | 16°/16° | 20°/12° | 24°/8° | 28°/4° |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Upside down | 1100 | 4.778 | 5.037 | 5.411 | 5.920 | 6.519 | 7.186 | 7.917 |
| Upside down | 1400 | 5.183 | 5.324 | 5.535 | 5.824 | 6.207 | 6.682 | 7.249 |
| Upside down | 1700 | 5.612 | 5.657 | 5.766 | 5.927 | 6.161 | 6.493 | 6.938 |
| Upright | 1100 | 4.609 | 4.335 | 4.171 | 4.152 | 4.323 | 4.711 | 5.326 |
| Upright | 1400 | 3.989 | 3.919 | 3.987 | 4.209 | 4.624 | 5.252 | 6.049 |
| Upright | 1700 | 3.759 | 3.840 | 4.073 | 4.459 | 5.018 | 5.740 | 6.574 |

## Socket clearance

The upper outside corner in the centered socket sketch has center (30, −19) mm in viewer coordinates and radius 4 mm. Its perpendicular clearance to the outside wall at angle θ is 11 cos(θ) − 30 sin(θ) + 1 mm. At 20° this gives 1.076 mm, and at 24° this gives −1.153 mm, indicating a breached wall. Shifting both socket and mating insert 2.25 mm inward gives 3.321 mm clearance on the inner side and 3.190 mm on the outer side at the upper corners for 12°/20°. This is a geometric check only. The footage cannot establish wall strength or the actual location of the manufacturer's socket.

## Reproduction

Install NumPy, SciPy and Pillow. Run `python3 -B examples/premier-offset/fit.py --check` from the repository root with FFmpeg available. The script streams two video frames, checks the RGB hashes and compares all 42 numerical rows against [results.csv](results.csv). Use `--save` to regenerate the data. [source.json](source.json) lists frame times, hashes and software versions. No media is saved. See [the original comparison](../premier-profile/README.md) for the edge extraction and projection method. All six 16°/16° cases were checked against the original comparison and agree within its numerical tolerance.
