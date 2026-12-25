# Earlier centered Premier Spike comparison · P04

See the [earlier P05 offset study](../premier-offset/README.md) and the [corrected P06 analysis](../premier-inner/README.md) for earlier estimates. The [six-view fit](../premier-slope-grid/README.md) describes the current P07 profile.

The [manufacturer’s assembly clip](https://www.premierspike.com/cdn/shop/videos/c/vp/0c0b4bd6685847be809723fe87f1d72c/0c0b4bd6685847be809723fe87f1d72c.HD-1080p-7.2Mbps-31711345.mp4?v=0#t=7.85) shows the rim upside down at 7.85 seconds and upright at 8.85 seconds. Each view is uncalibrated. The 16° and 19° shapes fit too similarly to identify the commercial part's angle. These are plausibility checks. Do not infer clamp fit, strength, tolerances or a measured section from these comparisons.

## Reproduce

Use FFmpeg on the command path and a Python environment with NumPy, SciPy and Pillow. From the project root run

```sh
python3 -B examples/premier-profile/fit.py --check
```

The check reopens the public video, decodes two frames in memory and compares their RGB hashes and all 30 rows with the saved files. An Internet connection is required. A change to the video or decoder can change the frame hashes. Use `--save` to intentionally replace the numerical outputs. No media is saved. See [source.json](source.json) for software versions, inputs and frame hashes, [fit.py](fit.py) for extraction and projection, and [results.csv](results.csv) for the numerical rows.

## Assumptions

- The inside base radius is 457.2 mm. Width is 46 mm, depth is 54 mm, and lower corner radius is 5 mm. The symmetric straight flanks are tangent to the rounded base and a central circular crown. The 16° model has a crown radius of 12.14375 mm. These dimensions are held fixed across views. The 5.5° variant is a smooth proxy for the old side angle. Its crown differs slightly from the old sketch.
- The angle is the wall's deviation from vertical. A larger angle narrows the upper shoulders. Trials vary both wall angle and tangent crown radius.
- Each frame is probed along 786 rays centered on a hand-seeded ellipse. White spans are selected by color and width. Of 646 and 526 accepted rays, respectively, every fourth ray contributes an inside and outside silhouette point, giving 324 and 264 fit residuals. Measured edges can include part of a tab, leg, net, lettering, or glare.
- Each trial separately fits a pinhole camera pose with a centered principal point at 960 × 540 px. No optical distortion, rolling shutter correction or camera calibration is available. Fixed focal lengths of 1,100, 1,400 and 1,700 pixels explore sensitivity. Each profile sample describes a horizontal 3D circle. Its projection gives a conic whose signed residual divided by local gradient magnitude estimates edge distance in pixels. The innermost and outermost limits across the projected circles define the ring envelope. A robust least-squares fit adjusts the camera for each shape.
- The columns median_px, p75_px and p85_px report absolute first-order residuals. Mean robust cost is SciPy's soft L1 least-squares cost divided by the number of residuals. Its scale parameter is 1.5 px. Smaller values give better agreement under the assumed geometry and camera model. Neighboring points are correlated and no statistical confidence is implied.

## Mean robust cost per sampled edge

| View | Assumed focal length (px) | 5.5° | 12° | 16° | 19° | 22° |
|---|---:|---:|---:|---:|---:|---:|
| Upside down | 1100 | 6.304 | 6.068 | 5.920 | 5.811 | 5.720 |
| Upside down | 1400 | 5.957 | 5.871 | 5.824 | 5.796 | 5.769 |
| Upside down | 1700 | 5.929 | 5.922 | 5.927 | 5.931 | 5.923 |
| Upright | 1100 | 4.741 | 4.358 | 4.152 | 4.030 | 3.938 |
| Upright | 1400 | 4.565 | 4.315 | 4.209 | 4.168 | 4.163 |
| Upright | 1700 | 4.660 | 4.502 | 4.459 | 4.462 | 4.498 |

The 16° and 19° trials differ by about 3% or less in robust cost in all six comparisons. Their order reverses at the longest assumed focal length. Larger angles fit some scenarios better. This material does not establish a unique angle or a verified width. An end-on photograph with a ruler in the section plane and midspan caliper readings at known heights would give much stronger constraints.

## Why P04 used 16°

The projection checks only use exterior outlines. In the prototype, the 22 × 29 mm illustrative socket has upper corners of radius 4 mm. The center of the left fillet is 16 mm from the inner edge and 35 mm above the base. The corresponding 5 mm base corner is centered at (5, 5) mm. For an angle θ from vertical the perpendicular gap from the socket corner to the straight flank in this sketch is

    gap in mm = 11 cos(θ) − 30 sin(θ) + 5 − 4

With the same opening, that leaves 3.30 mm at 16° and 1.63 mm at 19°. At 22° the two shapes intersect by about 0.04 mm. We selected 16° to retain a larger margin around the assumed socket while testing a more triangular exterior. This calculation describes clearance in one sketch. The real socket dimensions, internal ribs and wall thickness remain unknown. Use the [measurement procedure](../../PREMIER.md#how-to-check-the-slope) to constrain the shape.
