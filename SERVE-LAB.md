# Serve Lab in Shot Studio

[Open Serve Lab](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?lab=cut) to watch a right-handed cut with the Atlas ball at **1× speed**. The dashed line continues the ball’s approach. The orange line shows the rebound. This simulated example turns **46.8° left**.

Both balls use a Premier Spike set with the [P07 clamp](PREMIER.md) and one 17° lip on the far side. The inner wall slopes 7° from vertical and the outer wall slopes 31°. The set carries the added mass of the jaws and the rest of the module. The five-serve [Blender scene](BLENDER.md) and the six [Serve Lab rigs](serve-lab/rigs/README.md) use this hardware.

[Watch a lip hit](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?lab=cut&mode=fly&example=lip). This additional example aims an original right-handed Atlas cut toward the far edge by changing two palm direction inputs. It holds the hand release, ball and net constant. The dotted purple path uses the bare set and the orange path includes P07. Toggle **Bare rim path**, press **Play** or select **Lip** on the timeline to inspect peak contact. **Exit example** restores the standard cut.

| Modeled result | Bare set | P07 at 17° |
| --- | ---: | ---: |
| Peak height of ball bottom after rebound | 0.366 m | 0.785 m |
| Landing radius from center | 2.553 m | 3.237 m |
| Peak lip force | No lip | 37.4 N |

Both paths touch the rim. This example illustrates an equipment change on one strike. It is separate from the 480 study trajectories. Halving the integration step from 25 to 12.5 microseconds changed the landing radii by less than 1 mm. [Paired results](dist/serve-data/edge.csv) To compare a standard rim with the adjustable lip, open [Roll simulation](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/#flight).

Use **Copy shot link** to share the serve, hand, ball, study view and stroke settings. Shared shots open with the spin overlay off. The link does not store the current frame, camera orbit or comparison ghost. People who prefer reduced motion can start playback with Play.

## Choose a tool

[Shot Studio](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html) opens on **Rim & lip**, with **Hand settings** and **Full body** underneath. **Serve Lab** is the second tab.

| Tool | Use it for |
| --- | --- |
| [Rim & lip](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html) | Try the lip on Premier Spike or TITAN, adjust stance or experiment with a push. |
| [Hand settings](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?shot=cut) | Set incoming spin, strike location, inflation or temperature. |
| [Full body](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/motion.html) | Explore body layers, joint motion, toss height and timing. |
| [Serve Lab](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?lab=cut) | Follow a P07 shot from the hand to the ground or compare the paired cut. |

When you arrive from a TITAN setup, Serve Lab keeps the selected ball and uses the fixed 17° Premier Spike setup. Choose Rim & lip to return to the selected equipment. Each tool has its own solver. Matching a ball, hand and serve name does not guarantee identical launch conditions.

## Try three comparisons

1. **Change the serve.** Choose **Reverse cut** and watch which way the ball leaves the net. Switch hands to mirror the swing. **Full swing** follows the whole shot. Choose **Guided** to slow down at hand and net contact, or pick a slower speed for the whole replay. Drag the timeline or use the left and right arrow keys to step through it.
2. **Change the fingers.** In **Hand contact**, choose **See through** and step from **Palm** to **Fingers**. **Index**, **Two** and **Three** select the fingers that actively curl. The other fingers can still touch the ball. In the opening cut, the palm contributes about 1% of the normal impulse and the middle finger releases last. Switching to **Index** alone makes this particular shot miss.
3. **Change the grip.** Select **Cut** and **Reset swing**. Under **Mesh grip**, switch from **Higher** to **Original**. The same strike now turns 23.9° left. Expand **How much comes from the swing and the mesh?** to compare both swings on both grip settings. These settings apply to cut and reverse cut. Dooley roll and drop have their own motion examples.

## See what makes the ball turn

**Spin direction** starts off. Turn it on below the camera controls to see the rotation arrow, detailed readings and a marked close-up during flight. It changes the display only. The turn angle stays visible either way.

In **Net & spin**, select **Overhead**. The ball approaches from the bottom of the screen. The green arrow shows rotation around the vertical axis as you look straight down. Tap **From above** on the close-up to see **roll** from behind the incoming ball, facing the net.

Choose **Full motion** and **Two** to compare the orange shot with a purple ghost. The simulations share the same position and velocity when the descending ball’s center reaches 38 cm above the ground. Each test then changes one part of the spin or removes it all. The green arrow and close-up still describe the orange shot.

For the opening cut, **Flip vertical spin** leaves a 43.7° turn to the left. **Flip roll** sends the ball 41.0° to the right. In this example, roll changes how the ball’s underside slides across the cords. The mesh pushes against that slide. The overhead arrow alone cannot predict the rebound.

## Read the results

**Turn at the net** measures the horizontal change in travel direction between the first mesh load and final separation. Left and right follow the incoming shot. These examples use a right hand, full motion and two curling fingers.

| Ball and serve | Original swing, original grip | Original swing, higher grip | Sharp swing, original grip | Sharp swing, higher grip |
| --- | ---: | ---: | ---: | ---: |
| Atlas cut | 3.3° left | 5.0° left | 23.9° left | 46.8° left |
| Atlas reverse cut | 3.9° right | 10.3° right | 8.4° right | 23.8° right |
| Premier Spike cut | 4.4° left | 5.6° left | 25.7° left | 46.2° left |
| Premier Spike reverse cut | 5.0° right | 10.5° right | 10.0° right | 23.7° right |

The sharp strokes and higher grip were chosen to explore reported turns of 45° for cuts and 20° for reverses. Real serves still need independent measurement. The sharp cut changes the toss, contact height and brush together. The Atlas approaches the mesh at 3.85 m/s forward and 4.59 m/s downward, compared with 5.97 and 3.74 m/s for the original cut. Changing grip alone preserves the approach.

## What the simulation assumes

- The precomputed trials start with a spin-free toss. An animated skeleton drives the arm, wrist and fingers. Pressure and friction against a flexible, pressurized shell determine release speed and rotation. The model does not solve for muscle forces or establish whether a player can perform the motion.
- Flight includes gravity, drag and spin-dependent lift. At 38 cm the mesh calculation starts with a relaxed shell and preserves the ball’s center motion and spin. The solver estimates grip from pip coverage and relief. It uses base friction coefficients of 0.12 and 0.35 before the pip adjustment. Actual grip, wall thickness, inflation and net tension need measurement.
- The wide view approximates sag and ball dent. At the three lip contacts the browser also uses recorded positions from the 642-node shell and 917 cord nodes in the contact close-up. The marked surface is interpolated onto the shell. The player integrates rotation from the recorded angular rates. The transparent comparison ball illustrates the bare path.
- The solver uses 6.2 MPa shell stiffness and 4.31 net loss scaling for this fitted study. It resolves motion of the frame and deck. The jaw connection stays rigid. This model cannot establish slip, breakage or the strength of a print.

## Which shots touched P07?

Across the 480 study trajectories, 270 returned from the mesh alone, 80 touched the rim without touching the lip, 2 touched the lip as well as the rim, and 128 missed. All have a calculated landing. Only the mesh-only returns have a clean turn angle. Hardware contacts display modeled peak loads and continue to the ground. A load above 0.05 N registers a contact. The stored time windows keep separate bounces distinct.

The two lip contacts were the [right-handed](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?lab=reverse&hand=R&ballId=T&count=1&var=1&mode=fly) and [left-handed](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?lab=reverse&hand=L&ballId=T&count=1&var=1&mode=fly) sharp Atlas reverse cuts with higher grip, a slower arm and only the index finger curling. The first contact was with the rim. The lip was reached later. At the higher grip, 40 of the 96 sharp variations returned cleanly, 8 struck the rim without the lip, 2 touched both and 46 missed. At original grip, the same group produced 40 clean returns, 10 rim contacts and 46 misses. These selected variations do not estimate a player’s success rate.

## Download the simulation results

- The [cut and reverse table](dist/serve-data/breaks.csv) includes 384 trials. Match `id`, `swing` and `grip_before_pips` together. The opening cut uses `R0T20`, `Sharp` and `0.35`. Positive `turn_left_deg` means left. Positive vertical spin is counterclockwise from above. Positive roll is clockwise facing the net. Blank cells indicate an unavailable result.
- [Grip and numerical sensitivity](dist/serve-data/sensitivity.csv) covers four right-handed examples at five grip settings. Finer time steps or contact sampling changed the turn by less than 0.15° in these tests. That measures numerical sensitivity only.
- [Original trials](dist/serve-data/original-trials.csv) cover all four serves. [Original spin comparisons](dist/serve-data/original-controls.csv) give the matched tests for both hands and balls.

To help calibrate the model, record the same marked ball from above and from the side. Include a scale, frame rate, hand contact and rebound. Record ball diameter, mass, material, wall thickness, inflation and net tension or bounce height.

[Change a stroke, recover the player files and rebuild the data](serve-lab/README.md) · [GitHub Pages version](https://graysonwills.github.io/roundnet-rim-lab/studio.html?lab=cut)
