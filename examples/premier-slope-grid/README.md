# Premier Spike P07 fit and clearance data

[Inspect the section](https://graysonwills.github.io/roundnet-rim-lab/#rim-premier) · [Compare P06 and P07](../../dist/Premier-profile.svg) · [Fit instructions](../../PREMIER.md) · [Ranking](Ranking.csv) · [Sensitivity](Sensitivity.csv)

Both angles are measured from vertical, inside first. This folder contains numerical comparisons from four assembly frames, a ground-level view and the open joint. The original media are excluded. See the [manufacturer clips and replacement part](../../PREMIER.md#how-to-check-the-slope), [ground-level view](https://www.youtube.com/watch?v=0H_oYFAGpA8&t=149s) and [corrected assembly samples](../premier-inner/measurements.json).

## Why P07 uses 7° inside and 31° outside

| Profile | Overall rank | Six-view score | Crown radius | Thinnest wall around assumed opening |
| --- | ---: | ---: | ---: | ---: |
| 12° / 37° | 1 | 2.510 | 0.025 mm | 2.07 mm breakthrough |
| 7° / 31° | 15 | 2.571 | 7.87 mm | 0.98 mm |
| 7° / 28° | 48 | 2.599 | 9.85 mm | 2.51 mm |
| 12° / 28° (P06) | 132 | 2.659 | 7.31 mm | 2.51 mm |

**12° / 37°** is the closest average outline in this family, with a 5.61% lower error score than P06. Its crown is almost a point. It gains on the assembled views and loses on the joint. On the bare lower-right arc, the median outer gap actually rises from 1.52 to 1.91 pixels. The inside gap rises from 2.50 to 3.38 pixels. Both comparisons use 45 pairs from the corrected trace and freshly fitted cameras. On the far half, the median outer gap falls from 6.02 to 4.38 pixels.

**7° / 31°** is the closest fit of the 594 profiles that enclose the working socket. A positive wall establishes geometric clearance only. The open-joint photo alone cannot resolve which side faces outward. A straight-on end photo with a scale and width measurements at several heights on a bare rail would do more to settle the clamp dimensions. P07 uses this pair. Its two outer pads sit 6 mm lower than the old ones.

## Method

- The grid checks 1,681 pairs from 0° to 40° by 1°. Exactly 1,200 satisfy the rounded profile constraints. The opening radius is fixed at 457.2 mm, the section at 46 × 54 mm, the lower corners at 5 mm. The crown is a tangent arc. The off-center 22 × 29 mm socket has 4 mm corner radii. These are model assumptions.
- Each photo gets one rigid pose for each shape. The four assembly frames use a centered perspective camera at 1,400 px focal length. The fitting code starts with projected conics and refines with visible tangents to the surfaces of revolution. The ground-level view uses a 1,650 px lens and 128 samples on the top and ends. The obscured lower edge is omitted. The replacement joint uses scaled orthographic projection, 61 exterior samples, and overall height to stabilize pose. The better of two orientations is scored on its exterior. Socket samples are excluded.
- For an absolute edge distance d in source pixels, the loss is 2.25 × (√(1 + (d / 1.5)²) − 1). Average the losses in each view, then give all six views equal weight. Lower is better. The viewer also reports median distances in pixels. Those describe a different statistic. Image scale, partial occlusion, edition differences, fixed dimensions and the chosen lens can all influence the result.
- Four profiles score within 1% of the minimum. Leaving out the bare, raised or lacing view gives 5° / 30°, 6° / 30° or 4° / 31° respectively. Omitting any one of the other three preserves 12° / 37°. Across those folds the reselected profiles average 2.797 on the omitted view versus 2.659 for fixed P06. The omitted image still gets a camera fit. Four views come from just two clips, so these are sensitivity checks with correlated observations. Equal weighting of the four sources favors 4° / 30°. At 1,100 and 1,700 px the assembly camera assumptions favor 17° / 33° and 7° / 40°.

## All five dial settings

[Download the 270 simulations](../../dist/premier-stops.csv). Each stroke uses the Premier set and a matched 85 g trial ball with one of three shell material models. The 27 groups combine three materials, three hand speeds and three brush inputs. Each gets five physical lip angles at time steps of 25 and 12.5 microseconds. The model requires a lip contact and a first landing beyond 1 m and within 8.5 m. Peak is the simulated maximum height of the underside after release.

| Stop | Median peak at 25 µs | Highest eligible peak in group at 25 µs | Highest at 12.5 µs |
| --- | ---: | ---: | ---: |
| 12° | 0.636 m | 0 | 0 |
| 17° | 0.775 m | 5 | 4 |
| 22° | 0.867 m | 0 | 1 |
| 27° | 0.995 m | 0 | 0 |
| 32° | 1.123 m | 21 | 21 |

For all five settings, 26 of 27 groups made lip contact and landed in the radial window. The 4.3 m/s TPE stroke with a −0.5 brush input missed the lip throughout. The only ranking change with a shorter time step was group 0, which switched from 17° to 22°. This is a model sensitivity test. The result depends on the chosen shots, lip contact rule and the assumed material properties. For the separate virtual 0°–17° sweep and prescribed entry speed tests, see the [simulation notes](../../REPLAY.md#premier-rail-revision).

Run `node examples/premier-slope-grid/stops.mjs` to recompute and verify the table in Node 23.9.0. Use `--write` to replace it after an intentional change.

## Checks

Run `node examples/premier-slope-grid/check.mjs` from the repository root. This checks the recorded scores, selected profile, pad locations, clearances and replay counts. It does not register the photographs again. [Denser sampling](Density-check.csv) repeats the first 45 ranks and P06 with 4,096 angular samples. [Mesh checks](Mesh-check.csv) compare the numerical outline to independent projections of the three modeled surfaces.

- [Ten STEP checks](assembly-checks.json) cover both locks and all five detents. [Pad samples](bearing-checks.json) inspect the two interfaces at 35 locations on each pad. [Moving mechanism](travel-checks.json) gives a conservative distance bound in mm, nearest part and lip angle. [Mass](mass.json) lists signed changes to the 170 g module and their local centers of mass.
- [Cord gaps](cord-checks.json) assume a particular webbing phase and diameter. [Shifted installation](cord-shift.json) uses 1 mm steps along the tangent. A negative value means a strand enters that part.
- [24 replays](replay-bed-clearance.json) and [two opening serves](replay-serve-clearance.json) check a sampled vertical distance to the moving net bed above the clamp footprint. They do not resolve every strand or establish load capacity, retention or physical fit.
