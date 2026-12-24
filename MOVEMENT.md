# From toss to landing

[Five stances and the same-side roll](STANCES.md) · [Player-specific comparison](COMPARISONS.md) · [Net joint loads and muscle paths](LOADS.md) · [Push and roll inputs](TECHNIQUES.md)

[Open Full body](https://graysonwills.github.io/roundnet-rim-lab/motion.html) · [Dooley-inspired study](https://graysonwills.github.io/roundnet-rim-lab/motion.html?style=roll) · [Equipment and solver guide](ADAPTING.md)

## What the experiment can answer

Try the same hand motion against balls arriving with different velocities. Compare predicted release speed, spin components, contact on the net and bounce. In **Targets**, request a speed and total spin. The search returns one candidate within the selected movement and shows the outcome of a fresh contact simulation. The lower-rebound option also varies net aim. The result is a hypothesis to test on court.

A ball trajectory cannot uniquely determine an athlete’s joint motion, neural firing, muscle recruitment or internal forces. The player is a scaled, procedural illustration with simplified activation and inverse kinematics. The model has no subject motion capture, EMG, individualized mass distribution, measured ligament mechanics, measured conduction velocities, balance controller or feedback reflexes. Avoid inferring tissue stress, injury risk or a prescribed technique from these numbers.

In Full body, select an anatomy layer and tap the model to pause and identify a structure. The name comes from the selected triangle group or hand instance. Merged regions such as the rib cage and the larger muscle groups get regional labels. A tap on a projected structure cannot distinguish all the tissues underneath. Rotate or zoom to separate them.

## Reproduce a comparison

From the repository root, save this as `compare-toss.mjs` and run `node compare-toss.mjs`. The two built-in presets change contact height, toss rise, turn and wrist action. This experiment changes only the rise. The palm aimer can still choose a different pitch and yaw for each trial.

```js
import {defaults, solve, assess} from './dist/movement.js';
import {spin} from './dist/studio-inputs.js';

for (const apex of [8, 64]) {
  const s = {...defaults('low'), apex};
  const r = solve(s, false);
  if (!r.handExit) throw Error('No hand release');
  console.log({
    rise_cm: apex,
    incoming_z_m_s: r.strikeStart.vz,
    speed_m_s: r.handExit.speed,
    spin_rpm: spin(r.handExit),
    first_net_m: r.entry?.patch,
    peak_bottom_m: r.flight?.apex,
    landing_radius_m: r.flight?.range,
    warnings: assess(s, r).warnings
  });
}
```

Use `solve(s)` with recording enabled to compute a rig or inspect frames. Use `plan(s, r, {speed: 10, spin: 450, low: false})` with the matching original settings and recorded result. Import `plan` from the same module. Check `valid` and `matched` before treating the result as a candidate. The supplied settings remain unchanged.

## Trace a change through the implementation

| Edit | Entry point | What to verify |
| --- | --- | --- |
| Add a movement | [styles and defaults](dist/movement.js), [buttons](dist/motion.html), [tips and URL parsing](motion-app.js) | Name, initial state, body geometry and cached files for both sets |
| Change shot direction or contact surface | [studio-inputs.js](dist/studio-inputs.js), [soft-geometry.js](dist/soft-geometry.js) | Sign of each angular velocity, digits that actually touched, mirrored hand |
| Add an incoming trajectory | [toss and prepare](dist/movement.js) | Position and velocity on both sides of time zero, initial momentum, launch timing |
| Add a motor command | [groups, drive and prepare](dist/movement.js) | Delay, rise and recovery, which physical input changes, and which tissue is colored in [athlete.js](athlete.js) |
| Change the pose | [pose and hinge geometry](dist/body-pose.js) | Segment lengths, reach residual, hand alignment during contact, both sides of the body |
| Edit a tissue attachment | [tissue-paths.js](tissue-paths.js), [athlete.js](athlete.js), [hand-source.js](hand-source.js) | Correct side, endpoint frame, layer visibility and finite posed geometry |
| Add a target | [plan](dist/movement.js), [worker](dist/motion-worker.js), [controls](motion-app.js) | State the units and weights. Validate each proposed solution with the complete forward model |
| Change geometry or cameras | [motion-scene.js](motion-scene.js), [soft-scene.js](soft-scene.js) | Orbit at release, strike, net touch and landing. Match the same frames used for plots |
| Refresh generated files | [bundle.mjs](bundle.mjs), [cache-motion.mjs](cache-motion.mjs) | Rebuild the bundle, all affected replays and any numerical fixtures |

For a new style, put the behavior in `toss` and `kinematics` first. Set its nominal stance, planted foot, off-hand motion, shoulder tilt, relative hand path, contact height and reachable range. Update the explicit keys in [verify-motion.mjs](verify-motion.mjs). A new spin recipe is independent of a body style. Keep the IDs stable for shared links. Use `host=P` or `host=T` on this page. Set `ballId=P` for the Big Ball or `ballId=T` for the Atlas, or omit it to follow the host. Movement lab uses the standard equipment definitions. The cross-links carry selected spin, host, hand, contact group and rim settings, with independent controls for the body experiment.

## Coordinates, time and units

- +X goes toward the set from the player, +Y is the player’s left and +Z is up. The net center is at (0, 0, 203.2) mm. Player positions, the rendered scene, `q.intercept` and shell display vertices use mm. State vectors and the integrator use SI. Angles shown to users are degrees. The solver accepts angular rates in rad/s.
- Movement settings use cm for player height, contact height above ground, horizontal travel, toss rise, reach past the reference line and both aim offsets. The stance reference lies 30 mm beyond the 2.6 m service circle or 1 m no-hit circle. The stance sets the toe positions and the shoulder velocity used for the strike. See [the footwork definitions](STANCES.md). The 8.5 m rally boundary is separate from service faults.
- Solver time starts 13 ms before the intended intercept. Negative times cover the windup and toss. The clock shown on screen is relative to the first nonzero hand load. Activation schedules use the intended intercept, so the two clocks can differ slightly.
- `r.flight.range` is a radius in meters. Legacy `r.range` is in feet. The peak uses the ball’s **underside above the ground** after set release. Missing flight means the solver could not resolve a clean launch and landing. A reported landing can include a rim hit.

## Model assumptions

**Toss.** The model solves the horizontal launch speed by bisection. A 1 ms midpoint integrator traces motion about the selected apex using gravity, area, mass and quadratic drag. The horizontal split is 80% forward and 60% across, mirrored for left-handed shots. A falling strike is 45 mm above release or 55% of the rise, whichever is smaller. A rising strike occurs at 88% of the requested rise. The unused apex is hypothetical in that case. A short modeled carry precedes launch. The full-body toss starts without spin. The supporting hand tracks the release position with a small finger curl. Its grip forces are unknown. A low rally uses a descending feed instead.

**Hand and mesh.** In this movement experiment every shell vertex starts with the same translational velocity and the impulse accumulator starts at the corresponding momentum. The solver aims the palm in isolated trials, accounting for incoming motion and drag. The full simulation has no steering correction after impact. The orange aim ring marks a request. The report uses the first loaded patch. See [REPLAY.md](REPLAY.md) for membrane, pip, cord, rail, foot and aerodynamic assumptions. Equipment coefficients and attachment geometry still require measurements.

**Commands and muscles.** Six rectangular excitations represent knee extension, hip extension, trunk rotation, shoulder rotation, elbow extension and wrist action. A user-set common delay precedes a first-order response. For constant excitation u, activation approaches u as exp(−Δt/τ), with 10 ms for activation and 40 ms for deactivation. The time constants follow the illustrative values in [OpenSim’s activation overview](https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim/pages/53090590/First-Order%2BActivation%2BDynamics). This implementation uses constant time scales. The command schedules, weights and movement limits are project assumptions. Nerve paths show commands. Muscle shading follows the delayed response. Only the striking arm has its own drive model.

**Transfer to motion.** For the normal swing speed, 18% and 17% of the weighted input come from knee and hip activation sampled 72 ms before contact. Shoulder and elbow activation at contact contribute 37% and 28%. The sum scales with the square root of relative stature and the spin recipe’s speed. Core drive controls torso angular speed. Wrist and elbow drive set the tangential sweep. The prescribed palm motion drives the shell contact solver, which determines spin. These weights are adjustable heuristics. There is no solution of individual muscle force–length or force–velocity curves.

**Joints and forces.** Two-link chains solve the elbow and knee positions by the law of cosines with a preferred bend plane. Lengths scale linearly from the 180 cm reference. The model bounds elbow and knee flexion at 150° and 148° and flags excessive hand angles or unreachable contacts. These are model limits. Unreachable limbs are projected to the nearest reach boundary. Such a replay can still show the ball result for the requested hand path, with a warning, and is excluded from the target search.

At maximum summed normal hand load the display takes the equal and opposite force and moment from shell nodes. It transfers the moment from the ball center to a joint using **Mⱼ = M꜀ + (center − joint) × F** in SI. This is the ball’s external contribution. Resolving internal moments requires segment dynamics, other external loads and measured motion. [OpenSim’s inverse dynamics tutorial](https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim33/pages/53674342/Tutorial%2B3%2B-%2BScaling%2BInverse%2BKinematics%2Band%2BInverse%2BDynamics) explains the additional data needed.

**Target search.** Four isolated hand trials adjust swing effort, torso drive and brush. One full re-aimed trial normally follows. Lower rebound adds two more aim depths. Rank by the Euclidean norm of speed error divided by 1.5 m/s and spin magnitude error divided by 160 rpm. The optional height term adds the peak in meters divided by 1.5. The search includes the original swing, keeps its spin family and reports achieved values. This small local search cannot certify optimality, spin-axis accuracy, legality or physical feasibility beyond the included checks.

## What to look for in the serve

The cut starts with a step, a turn away from the net and a raised striking hand. The elbow comes forward while the hand trails. After the brush, the arm crosses the torso and folds toward the opposite shoulder. The reverse shifts the stance laterally and brings the elbow lower to reach the opposite side of the ball. The drop uses a shorter finish. The free arm moves from the toss toward a balancing position as the rear heel turns up. Switching hands reflects the movement across the court centerline.

For visual reference, watch [Toucans Leipzig’s cut tutorial near 3:11](https://www.youtube.com/watch?v=PKMgrEzkDDQ&t=191s). The raised hand, leading elbow, quick turn and cross-body follow-through are visible within roughly one second. Our poses use this sequence as a qualitative guide. The contact height of 85 cm, joint trajectories, timing and the reverse and drop variations are design assumptions. The clip supplies no calibrated joint angles, motion capture, spin measurements or tissue loads.

## Reading the five layers

The rig in [body-pose.js](dist/body-pose.js) supplies one set of landmarks to the clothing, skeleton, muscles, ligament view and nerve drawing. The detailed hand is shared with the close-up viewer. The court uses a second, mirrored copy for the free hand. Both wrists join the palm 59 mm proximal to its origin and 23 mm toward its back.

- **Stance and trunk.** The pelvis shifts toward the support leg and starts turning ahead of the chest. Each foot pivots at the toe during heel lift. The support shoe stays down through the trailing step. The rig derives shin and thigh positions from 434 and 445 mm segments at 180 cm stature. The torso bends and twists along its length. The vertebral drawing has five lumbar, twelve thoracic and seven cervical levels. Posture drives this shared deformation. Whole-body momentum gives an estimated combined ground reaction. Splitting that force between feet, locating the center of pressure and resolving vertebral rotation would require additional measurements.
- **Shoulder and arm.** Moving shoulder sockets and scapulae glide relative to the thorax. A clavicle joins each socket to the sternum. Arm length is 329 mm plus 277 mm at reference height. The rig tests 90 bend directions on the circle that satisfies both lengths. For the five service motions it scores each direction over seven samples spanning the prescribed strike. Other motions use a single contact pose. The score includes wrist angle, deviation, forearm roll and elbow position. The resulting bend plane follows the stroke independently of fast finger rotation. The weights and angles are fitting preferences. Low cut and roll fixtures check that the elbow sits below the shoulder and the wrist reaches ahead of the elbow at contact. These checks cover the two illustrated poses. A reachable pose still may require excessive rotation, particularly in the prescribed wrist flick.
- **Forearm and wrist.** The distal radius follows the thumb as the palm turns. Flexion, deviation and rotation are resolved using an elbow-relative frame. The forearm surface twists progressively toward the cuff as the hand turns. The prescribed palm pose controls the arm for 36 ms on cut, reverse, push and Dooley serves, 40 ms on drops and 58 ms on other strokes. These are animation windows. Physical contact starts and ends when the solver finds and loses contact with the ball. On the five serves, cubic interpolation joins the preparation and follow-through to the position and rate of motion at the edges of that window. Large wrist angles can remain, especially on the reverse. Do not treat the rendered wrist pose as a training target. If the arm cannot reach, the illustrated wrist stops at its reach limit while the ball solver still uses the requested path.
- **Muscles and nerves.** Named paths include pectoralis major, latissimus dorsi, supraspinatus, biceps, triceps, pronator teres, brachioradialis, gluteus medius, rectus femoris, biceps femoris and gastrocnemius. The Achilles path connects the calf to the heel. Paths move with both attachment frames. Muscle color follows group activation. Nerve color follows an earlier command. The brachial plexus and sciatic paths are schematic. The display has no measured EMG, recruitment, proprioceptive feedback or conduction speeds.
- **Ligaments.** The translucent skeleton reveals bands between modeled attachment landmarks. These include shoulder and hip capsular fibers, elbow collateral and annular ligaments, knee cruciates and collaterals, ankle and foot restraints and spinal bands. Paths follow nearby segments. They have no constitutive law, individual slack length, wrapping contact or failure threshold. A visible length or crossing tells you nothing reliable about tissue load.

For code inspection, `kinematics(s, r.q, r.entry?.time).at(t)` returns `pelvicRotation`, `rotation`, `wristFlexion`, `wristDeviation`, `forearmRotation` and `wristBend` in degrees. The first two are signed body turns. Wrist quantities use the striking side’s local frame. `p.left.grounded` and `p.right.grounded` describe toe placement. `reachError`, `tossError` and each side’s `legError` are geometric residuals in millimeters. A ground flag alone cannot establish balance.

## Evidence and calibration

These references inform the structure of the model. The parameters remain estimates for roundnet.

| Reference | How it informs this implementation |
| --- | --- |
| [Rajagopal et al., full-body musculoskeletal model](https://pubmed.ncbi.nlm.nih.gov/27392337/) | Separates prescribed segment movement from muscle-driven predictions. That study evaluated gait. This lab uses a simpler posed chain. |
| [Holzbaur et al., upper-extremity model](https://pubmed.ncbi.nlm.nih.gov/16078622/) | Distinguishes shoulder, elbow, forearm, wrist and digit motion. |
| [Seth et al., scapulothoracic joint](https://pmc.ncbi.nlm.nih.gov/articles/PMC4712143/) | Treats scapular mobility relative to the thorax as distinct from arm rotation. Here the glide is prescribed. |
| [Segmental momentum in a tennis serve](https://pubmed.ncbi.nlm.nih.gov/23724603/) | Motivates staggered proximal and distal motion. The timing and weights in this roundnet study are assumptions. |
| [Knee ligament model](https://pubmed.ncbi.nlm.nih.gov/24611807/) and [specimen-specific elbow ligaments](https://pubmed.ncbi.nlm.nih.gov/23366643/) | Explain why ligament placement, joint axes and individual dimensions matter. This visualization estimates only attachment paths. |

### Film observations

- [Greer Roundnet](https://www.youtube.com/shorts/0SHpUTqByMA), approximately 0.60–1.14 s. A wide base, a low toss, elbow lead, long reach and trailing recovery step guided the setup and follow-through.
- [Colin Roundnet](https://www.youtube.com/shorts/qBWyq2LIcwQ), approximately 0.70–1.20 s. A more pronounced side bend and opposing arm arcs informed the counterbalance. The striking hand is difficult to identify at contact. The two clips show different movements. The roll preset combines general features as a **Dooley-inspired study**. It cannot establish the exact mechanics of a particular player.
- [2026 finals footage](https://www.youtube.com/watch?v=gofmdWvum3E&t=8s), approximately 8.7–10.5 s. The lateral shift over a flexed knee and extended opposite leg influenced the rally stance.

A single broadcast view cannot establish joint axes, absolute speeds or spin. The 8 cm and 64 cm tosses are experiments. The [IRF rules](https://www.roundnetfederation.org/official-rules) specify separation from release. The lab tests 10 cm of straight-line displacement, with no automated officiating of other service conditions.

For calibration, record synchronized side and head-on high-speed footage with a visible length scale and a marked ball. Fit player segment lengths and motion before tuning the contact law. Compare spin axes, apex, first mesh touch, time of rebound and landing on separate held-out swings. Record ball pressure, mass, temperature and a center drop test for each net. Keep trial data separate from this public app unless everyone involved has authorized publication.

## Rebuild and test

```sh
npm ci
node verify-hand-anatomy.mjs
node verify-anatomy.mjs
npm run build
node cache-motion.mjs
node verify-motion.mjs
node verify-motion.mjs --solve
npm test
npm run test:extended
```

The anatomy checks exercise wrist attachment, mirrored joints, fixed lengths, planted feet, forearm continuity and finite geometry. The full-body check also samples twelve serve tracks every 5 ms across three motions, two hands and two balls. It compares the palm with the prescribed strike and checks wrist velocity at both transitions. It does not solve the deforming shell.

The sixteen compressed movement replays contain all recorded display frames, plus unrounded state and reaction data. Rebuild them after any change affecting motion inputs or the contact solver. The short test checks continuity, momentum, segment lengths, handedness, activation, contact error below 15 mm for the eight original matched defaults, force transfer and landing. The optional fresh solve requires improvement over the initial target error. Passing these tests establishes software consistency only.
