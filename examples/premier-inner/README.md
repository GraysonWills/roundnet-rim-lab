# P06 white rim photo checks

The [P07 six-view comparison](../premier-slope-grid/README.md) supersedes this earlier fit. The original measurement data below are preserved for comparison.

This folder contains numerical image measurements and reproducible tests. The 12° inner and 28° outer angles are **model assumptions** measured from vertical. No production drawing or caliper reading established those angles. All image coordinates are in source pixels. No video or image is included.

[Current P07 measurement diagram](../../dist/Premier-inner.svg)

[Inside gauges](../../dist/Premier-inner-tools.zip) · [Outside gauges](../../dist/Premier-slope-tools.zip) · [Clamp and fit instructions](../../PREMIER.md)

## Run the checks

Use Python 3.12 with NumPy and SciPy from this directory. The two checks below use [measurements.json](measurements.json) and run offline.

```sh
python -B study.py --check
python -B curvature.py --check
```

The first repeats 708 fitted camera poses. The second repeats 36 fits with extra points along the inside face. Both compare their output to the saved CSV files. Use `--save` only when intentionally replacing those files. Inputs were tested with NumPy 2.5.5 and SciPy 1.18.1. Do not use optimized Python mode, which disables validation assertions.

For an optional check against the source clips, install Pillow and place FFmpeg on the command path. Run `python -B check_images.py`. This streams four source frames into memory and checks decoded RGB hashes, the original and corrected paired coordinates, and [outer-shifts.csv](outer-shifts.csv). No video is saved. A changed remote asset or decoder can change these hashes. The original run used FFmpeg 8.0.1 and Pillow 13.0.0.

## Why the image trace changed

The outdoor footage at [25.2 and 25.6 seconds](https://www.premierspike.com/cdn/shop/videos/c/vp/8b246bed2bff40d68f06ae752f53376a/8b246bed2bff40d68f06ae752f53376a.HD-1080p-2.5Mbps-31711277.mp4?v=0#t=25.2) has blue lettering and blue-tinted shadows. The first method required every channel to exceed 155 and the channel spread to stay below 48. That test stopped inside the rim on many lower-right rays.

The revised trace searches 786 rays from the same initial ellipses, with a wider search interval. It accepts blue values of at least 125, blue minus green of at least −18 and green minus red of at least −23. It closes small gaps and rejects short runs. At either end of the accepted span, it searches for the strongest local blue-channel transition of the expected sign. A neighborhood check removes isolated points. The method uses no CAD outline. The color rules are specific to these frames and leave some gaps.

| Outdoor time | Matched lower-right rays | Median outward correction | Corrected pairs | Pairs after excluding lower right |
|---|---:|---:|---:|---:|
| 25.2 s | 35 of 37 | 46.0 px | 172 | 127 |
| 25.6 s | 11 of 13 | 54.3 px | 167 | 127 |

The median uses every original fitted ray in that quadrant for which a corrected edge could be found at the same direction. Rejected rays have blank corrected coordinates. An independent subsample takes every fourth accepted pair for the camera fits. Each exclusion drops both ends of a ray with nonnegative x and y displacement from the search center. The exclusion is applied after sampling to avoid shifting the retained sample.

## What the fits support

The other [assembly sequence at 7.85 and 8.85 seconds](https://www.premierspike.com/cdn/shop/videos/c/vp/0c0b4bd6685847be809723fe87f1d72c/0c0b4bd6685847be809723fe87f1d72c.HD-1080p-7.2Mbps-31711345.mp4?v=0#t=7.85) includes an inverted view. Each trial independently fits the pose of a centered pinhole camera. The two clips provide four observations reused at three focal lengths. Lenses, distortion and exact dimensions are unknown. These trials are correlated sensitivity checks.

At a 457.2 mm inner base radius, 46 mm width, 54 mm height and 5 mm lower radii, the table shows the lowest-cost inside angle for a 28° outside face among 0°, 4°, 8°, 12°, 16° and 20°.

| Frame | 1,100 px focal length | 1,400 px | 1,700 px |
|---|---:|---:|---:|
| 7.85 s, inverted | 4° | 4° | 4° |
| 8.85 s, upright | 20° | 16° | 12° |
| 25.2 s, upright | 20° | 12° | 4° |
| 25.2 s, lower right excluded | 20° | 12° | 4° |
| 25.6 s, upright | 20° | 12° | 4° |
| 25.6 s, lower right excluded | 20° | 12° | 4° |

At 12° inside, 28° outside fit better than 20° in all twelve full-frame comparisons and better than 24° in eleven. The latter exception differed by just 0.19% in cost. The 28° outside shape remains plausible. The best inside angle depends on the assumed lens and dimensions. At 25.2 s and 1,400 px, changing the inside radius from 445.2 to 457.2 to 469.2 mm moves the preferred inner angle from 16° to 12° to 8°.

The [pose data](fits.csv) also test 42 × 50, 50 × 54, 46 × 50 and 46 × 58 mm sections. The last envelope cannot form a positive-radius tangent crown at 20° inside and 28° outside. These twelve impossible cases are omitted. The four mask names identify the original and corrected traces with or without the outdoor lower-right pairs. Each row reports a first-order projected edge distance, a mean robust cost and the fitted pose. Cost is the mean soft L1 loss per sampled point at 1.5 px scale. The inside and outside subcosts use that same pose. Lower values mean closer agreement under the stated inputs. Differences in retained points prevent interpreting absolute cost changes between masks as intrinsic improvements to the plastic shape.

## What the whole inner face contributes

The upper crest and lower corner have circular arcs tangent to the straight flank. To check whether the videos could reveal an intermediate bend, we added 23 interior samples and bowed the 12° inside face radially by ±1.5 mm with a squared sine, preserving both end positions and tangents. Positive offsets move away from the mesh. The [curvature trials](curvature.csv) show that a 1.5 mm recess left the outline cost unchanged. Bowing toward the mesh changed it by at most 0.251%. Even a visible silhouette cannot establish the intervening wall or the true socket shape. A square-on end view with a scale and measurements along the midspan are still required for a physical fit check.

## How a different inside wall affects the clamp

The [P06 CAD comparison](P06-inner-sweep.csv) holds the 46 × 54 mm envelope, base corner radii, inside base radius, P06 clamp and 28° outer face fixed. The sweep treats the rail as filled, with no preload or deflection. Crown radius and location are recalculated for tangency as the inner angle changes. The two curved cases keep the P06 crest and use 32 straight intervals along the inside wall, offset by the same squared sine as the image study.

At 8° inside, the rigid jaw overlaps the reference by 27.13 mm³. At 16°, the nearest gap between either inside pad and the rail is 0.20 mm. The gap across the top edge of each pad is about 1.76 mm horizontally. A 1.5 mm bulge toward the mesh intersects each nominal pad by roughly 301–302 mm³. These results describe model geometry. A real part may deform or move under load. Never force a mismatched jaw onto a rim.

The CSV includes two rows per section, one per inner pad. Jaw intrusion refers to the whole jaw and is repeated on both rows. Positive radial gaps mean open space. Negative radial gaps mean interference. Heights are measured from the underside.
