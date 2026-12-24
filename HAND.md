# Wrist, hand and finger model

The rendered skin and the hand layers use the same digit landmarks as the ball contact model. A right hand points toward the fingertips along local **U**, toward the thumb along **V** and toward the back of the hand along **W**. The geometry is in millimeters. The wrist attaches at `−59 U + 23 W` relative to the palm origin. For the left hand, the local V reflection changes handedness exactly once. Both hands retain the same palm side and dorsal nail placement.

Shot Studio shows a short forearm section. Movement Lab ends the skin at the wrist and uses the player's articulated forearm. The wrist pivots with the arm. The fingers use the poses from [hand-pads.js](dist/hand-pads.js), and the skin blends around each joint center. The nails move with their distal phalanges.

## What the layers show

| Layer | How to read it |
| --- | --- |
| Skeleton | Eight carpal shapes, five metacarpals and fourteen phalanges per hand. The four fingers bend at the knuckle, middle and end joints. The thumb has a base joint, a knuckle and a single interphalangeal joint. |
| Ligaments | Paired collateral bands and palm-side plates span fourteen knuckle and interphalangeal joints. Separate restraints cross the thumb base and wrist. Their attachment points follow the bones. |
| Muscles | The thumb and little-finger mounds, adductor pollicis, interossei and lumbricals are schematic. The deep flexors run to the distal phalanges. Superficial flexor slips terminate on the middle phalanges. Extensor paths run along the back of the hand. A shared activation estimate drives the muscle color. |
| Nerves | Median and ulnar pathways show command timing. Light-blue digital branches show a conventional sensory distribution split at the ring finger. The model leaves these branches unlit by the motor command. |

The anatomy layers do not compute individual muscle recruitment, fatigue, tissue failure, tendon tension, nerve conduction or sensation. The wrist bones share a frame, so the model cannot reproduce intercarpal motion. Each digit uses a prescribed hinge chain. It approximates thumb motion without full opposition or independent axial rotation of the knuckles. Hand dimensions are illustrative. Quantitative predictions require measured kinematics and actual ball and contact properties.

## Evidence and assumptions

- In the [cut technique comparison](https://www.youtube.com/shorts/lJaOkd-6l58), the hand spreads during approach and the fingers angle down in the follow-through. The edited views around 4.5 to 5 seconds distinguish index, middle and three-finger actions. They cannot identify the contact force per finger. The available practice settings use their own pad groups.
- The [wrist recordings in supplements S1 and S2](https://pmc.ncbi.nlm.nih.gov/articles/PMC10202581/) distinguish flexion and extension from side-to-side deviation. The filmed participant and the reconstructed carpal motion informed the wrist attachment and the separate forearm. These controlled motions do not establish roundnet swing angles.
- [Four-dimensional CT of finger flexion](https://doi.org/10.1016/j.clinbiomech.2020.105188) and [dynamic CT of thumb opposition](https://pubmed.ncbi.nlm.nih.gov/27198890/) illustrate motion beyond the hinge approximation. The joint-angle weighting in the program is an assumption.
- [Chen and colleagues](https://pubmed.ncbi.nlm.nih.gov/25703864/) measured changes in collateral ligament length during finger flexion. [Strauch and colleagues](https://pubmed.ncbi.nlm.nih.gov/8169374/) identified distinct ligament structures at the thumb base. These informed the paired side bands and separate thumb-base paths. Their material properties are outside the solver.
- [Loukas and colleagues](https://pubmed.ncbi.nlm.nih.gov/17542535/) documented variation in median and ulnar sensory distribution. [A cadaveric study of nerve communication](https://pmc.ncbi.nlm.nih.gov/articles/PMC4812040/) also describes variation in motor pathways. The viewer shows a simplified pattern.

## Check or modify the model

Run `node verify-hand-anatomy.mjs` after installing the dependencies. This is a static check of both hands, five contact postures, nail and joint registration, the wrist attachment, layer visibility and finite geometry. It does not simulate a shot. The separate `node verify-hand.mjs` checks prescribed velocities and actual contacts using the ball solver.

Edit [hand-source.js](hand-source.js) to change the display. Edit [hand-pads.js](dist/hand-pads.js) only when changing physical contact geometry or joint drives. Regenerate affected replays after changing contact physics, then rebuild the viewer. See [Movement Lab](MOVEMENT.md) and the [replay instructions](REPLAY.md#shot-studio).
