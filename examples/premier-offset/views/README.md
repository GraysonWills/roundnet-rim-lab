# Earlier P05 study · Premier Spike rim slope check

**Superseded.** The initial outdoor trace missed shadowed plastic and blue lettering in the lower right. See the [corrected P06 measurements](../../premier-inner/README.md) before interpreting the older estimates below.

**Keep 12° inside and 20° outside as the working profile.** It moves the rounded crest 2.95 mm toward the mesh. The footage supports a greater slope on the outside and gives reason to check an even steeper face. We could not identify an exact production angle, product revision or cross section from the images. These wall angles are measured from vertical and are independent of the adjustable lip.

## What is visible

- [Premier Spike outdoor unboxing, 25.2–25.6 seconds](https://www.premierspike.com/cdn/shop/videos/c/vp/8b246bed2bff40d68f06ae752f53376a/8b246bed2bff40d68f06ae752f53376a.HD-1080p-2.5Mbps-31711277.mp4?v=0#t=25.2) shows the upright ring without netting. [Another Premier Spike assembly video, 7.85–8.85 seconds](https://www.premierspike.com/cdn/shop/videos/c/vp/0c0b4bd6685847be809723fe87f1d72c/0c0b4bd6685847be809723fe87f1d72c.HD-1080p-7.2Mbps-31711345.mp4?v=0#t=7.85) shows the ring upside down, then upright. We compared both visible boundaries.
- [TOPS Roundnet preview, 2:30](https://www.youtube.com/watch?v=0H_oYFAGpA8&t=150s) shows the assembled net near ground level. At 149.5 and 150.2 seconds, the four median **image angles** across the left and right sides ranged from 44.1° to 46.3°. We used three color thresholds and three placements of a 19-pixel-high window per side. The mesh, lower hooks, curved shoulders, lens and perspective all affect this short visible outline. It cannot establish a 45° plastic wall. The same video shows the [top at 2:20](https://www.youtube.com/watch?v=0H_oYFAGpA8&t=140s) and [underside at 2:43](https://www.youtube.com/watch?v=0H_oYFAGpA8&t=163s).

## How much does the assumed size matter?

All baseline profiles use a 46 mm wide × 54 mm high envelope, a 457.2 mm inside base radius, 5 mm lower corner radii and a circular crest tangent to both walls. The crest radius and position change with wall angle. We fitted a separate camera pose for each shape and assumed focal length of 1,100, 1,400 or 1,700 pixels. Four video frames at three focal lengths produce 12 comparisons. They share the same images and do not establish statistical confidence.

| Inner / outer | Compared with 12° / 20° at the same size |
|---|---|
| 20° / 12° | Higher error in all 12 comparisons |
| 16° / 16° | Higher error in nine of 12 |
| 12° / 24° | 1.1–5.2% lower error in all 12 |
| 12° / 28° | 2.2–10.7% lower error in all 12 |

The outdoor video illustrates the ambiguity. Reducing the assumed section to **42 × 50 mm** at 12°/20° lowered error by **10.7–18.9%** in its six comparisons. That beat the 46 × 54 mm section at 12°/28° in all six. The smaller envelope worsened the fit in the upside-down view from the other video. We cannot infer the true size from this test.

The outdoor sensitivity check covered six assumed sizes and two alternative color settings at the baseline size. At each of the 48 frame, lens and input combinations, 12°/24° and 12°/28° gave lower mean robust cost than 12°/20°. The error metric is the mean soft L1 cost per sampled edge with a 1.5-pixel scale. It measures image agreement only. The tested alternatives do not verify clamp fit or load capacity.

**To settle the slope**, measure the horizontal position of each face at 10 and 30 mm above the underside at midspan, away from hooks and joints. At that 20 mm height interval, a straight 20° wall shifts 7.3 mm, a 24° wall shifts 8.9 mm, and a 28° wall shifts 10.6 mm. Check that both readings fall on the straight wall. A square-on end photo with a ruler in the same plane would help confirm the crest and base shape.

[Outdoor ring data](data/results.csv) · [Other assembly data](data/landscape.csv) · [Size and color checks](data/sensitivity.csv) · [Side traces](data/side.csv) · [Outdoor source details](data/source.json) · [Other source details](data/landscape-source.json)

[Related pose and edge fitting example](../README.md) · [Instructions for three outside slope gauges](../angles/README.md) · [STL and STEP tools](../../../dist/Premier-slope-tools.zip)
