# From toss to landing

[Open Movement lab](https://graysonwills.github.io/roundnet-rim-lab/motion.html) · [Dooley roll study](https://graysonwills.github.io/roundnet-rim-lab/motion.html?style=roll) · [Equipment and solver guide](ADAPTING.md)

## What the experiment can answer

Try the same hand motion against balls arriving with different velocities. Compare predicted release speed, spin components, contact on the net and bounce. In **Targets**, request a speed and total spin. The search returns one candidate within the selected movement and shows the outcome of a fresh contact simulation. The lower-rebound option also varies net aim. The result is a hypothesis to test on court.

A ball trajectory cannot uniquely determine an athlete’s joint motion, neural firing, muscle recruitment or internal forces. The player is a scaled, procedural illustration with simplified activation and inverse kinematics. The model has no subject motion capture, EMG, individualized mass distribution, ligament model, measured conduction velocities, balance controller or feedback reflexes. Avoid inferring tissue stress, injury risk or a prescribed technique from these numbers.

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
| Change the pose | [kinematics and chain](dist/movement.js) | Segment lengths, reach residual, hand alignment during contact, both sides of the body |
| Add a target | [plan](dist/movement.js), [worker](dist/motion-worker.js), [controls](motion-app.js) | State the units and weights. Validate each proposed solution with the complete forward model |
| Change geometry or cameras | [motion-scene.js](motion-scene.js), [soft-scene.js](soft-scene.js) | Orbit at release, strike, net touch and landing. Match the same frames used for plots |
| Refresh generated files | [bundle.mjs](bundle.mjs), [cache-motion.mjs](cache-motion.mjs) | Rebuild the bundle, all affected replays and any numerical fixtures |

For a new style, put the behavior in `toss` and `kinematics` first. Set its nominal stance, planted foot, off-hand motion, shoulder tilt, relative hand path, contact height and reachable range. Update the explicit keys in [verify-motion.mjs](verify-motion.mjs). A new spin recipe is independent of a body style. Keep the IDs stable for shared links. Use `host=P` or `host=T` on this page. Set `ballId=P` for the Big Ball or `ballId=T` for the Atlas, or omit it to follow the host. Movement lab uses the standard equipment definitions. The cross-links carry selected spin, host, hand, contact group and rim settings, without transferring a custom Shot studio build.

## Coordinates, time and units

- +X goes toward the set from the player, +Y is the player’s left and +Z is up. The net center is at (0, 0, 203.2) mm. Player positions, the rendered scene, `q.intercept` and shell display vertices use mm. State vectors and the integrator use SI. Angles shown to users are degrees. The solver accepts angular rates in rad/s.
- Movement settings use cm for player height, contact height above ground, horizontal travel, toss rise, reach past the reference line and both aim offsets. The front toe begins 30 mm beyond the 2.6 m service circle or 1 m no-hit circle. Feet and line positions are illustrative. The 8.5 m rally boundary is separate from service faults.
- Solver time starts 13 ms before the intended intercept. Negative times cover the windup and toss. The clock shown on screen is relative to the first nonzero hand load. Activation schedules use the intended intercept, so the two clocks can differ slightly.
- `r.flight.range` is a radius in meters. Legacy `r.range` is in feet. The peak uses the ball’s **underside above the ground** after set release. Missing flight means the solver could not resolve a clean launch and landing. A reported landing can include a rim hit.

## Model assumptions

**Toss.** The model solves the horizontal launch speed by bisection. A 1 ms midpoint integrator traces motion about the selected apex using gravity, area, mass and quadratic drag. The horizontal split is 80% forward and 60% across, mirrored for left-handed shots. A falling strike is 45 mm above release or 55% of the rise, whichever is smaller. A rising strike occurs at 88% of the requested rise. The unused apex is hypothetical in that case. A short modeled carry precedes launch. The toss starts without spin and the releasing hand has no contact-force solve. A low rally uses a descending feed instead.

**Hand and mesh.** Every shell vertex gets the same initial translational velocity and the impulse accumulator starts at the corresponding momentum. The solver aims the palm in isolated trials, accounting for incoming motion and drag. The full simulation has no steering correction after impact. The orange aim ring marks a request. The report uses the first loaded patch. See [REPLAY.md](REPLAY.md) for membrane, pip, cord, rail, foot and aerodynamic assumptions. Equipment coefficients and attachment geometry still require measurements.

**Commands and muscles.** Six rectangular excitations represent knee extension, hip extension, trunk rotation, shoulder rotation, elbow extension and wrist action. A user-set common delay precedes a first-order response. For constant excitation u, activation approaches u as exp(−Δt/τ), with 10 ms for activation and 40 ms for deactivation. The time constants follow the illustrative values in [OpenSim’s activation overview](https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim/pages/53090590/First-Order%2BActivation%2BDynamics). This implementation uses constant time scales. The command schedules, weights and movement limits are project assumptions. Nerve paths show commands. Muscle shading follows the delayed response. Only the striking arm has its own drive model.

**Transfer to motion.** For the normal swing speed, 18% and 17% of the weighted input come from knee and hip activation sampled 72 ms before contact. Shoulder and elbow activation at contact contribute 37% and 28%. The sum scales with the square root of relative stature and the spin recipe’s speed. Core drive controls torso angular speed. Wrist and elbow drive set the tangential sweep. The prescribed palm motion drives the shell contact solver, which determines spin. These weights are adjustable heuristics. There is no solution of individual muscle force–length or force–velocity curves.

**Joints and forces.** Two-link chains solve the elbow and knee positions by the law of cosines with a preferred bend plane. Lengths scale linearly from the 180 cm reference. The model bounds elbow and knee flexion at 150° and 148° and flags excessive hand angles or unreachable contacts. These are model limits. Unreachable limbs are projected to the nearest reach boundary. Such a replay can still show the ball result for the requested hand path, with a warning, and is excluded from the target search.

At maximum summed normal hand load the display takes the equal and opposite force and moment from shell nodes. It transfers the moment from the ball center to a joint using **Mⱼ = M꜀ + (center − joint) × F** in SI. This is the ball’s external contribution. Resolving internal moments requires segment dynamics, other external loads and measured motion. [OpenSim’s inverse dynamics tutorial](https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim33/pages/53674342/Tutorial%2B3%2B-%2BScaling%2BInverse%2BKinematics%2Band%2BInverse%2BDynamics) explains the additional data needed.

**Target search.** Four isolated hand trials adjust swing effort, torso drive and brush. One full re-aimed trial normally follows. Lower rebound adds two more aim depths. Rank by the Euclidean norm of speed error divided by 1.5 m/s and spin magnitude error divided by 160 rpm. The optional height term adds the peak in meters divided by 1.5. The search includes the original swing, keeps its spin family and reports achieved values. This small local search cannot certify optimality, spin-axis accuracy, legality or physical feasibility beyond the included checks.

## Evidence and calibration

[Colin Roundnet’s Dooley roll clip](https://www.youtube.com/watch?v=qBWyq2LIcwQ&t=3s) informed the raised leg, lateral lean and arm counterbalance. [Scott Beeks’ toss lesson](https://www.youtube.com/watch?v=2XsXSMXQBR4&t=86s) illustrates vertical and lateral separation. Neither clip measures joint angles or RPM. The 8 cm and 64 cm tosses are experiments. The [IRF rules](https://www.roundnetfederation.org/official-rules) specify separation from release. The lab tests 10 cm of straight-line displacement, with no automated officiating of other service conditions.

For calibration, record synchronized side and head-on high-speed footage with a visible length scale and a marked ball. Fit player segment lengths and motion before tuning the contact law. Compare spin axes, apex, first mesh touch, time of rebound and landing on separate held-out swings. Record ball pressure, mass, temperature and a center drop test for each net. Keep trial data separate from this public app unless everyone involved has authorized publication.

## Rebuild and test

```sh
npm ci
npm run build
node cache-motion.mjs
node verify-motion.mjs
node verify-motion.mjs --solve
npm test
npm run test:extended
```

The sixteen compressed movement replays contain all recorded display frames, plus unrounded state and reaction data. Rebuild them after any change affecting motion inputs or the contact solver. The short test checks continuity, momentum, segment lengths, handedness, activation, contact error below 15 mm for the eight original matched defaults, force transfer and landing. The optional fresh solve requires improvement over the initial target error. Passing these tests establishes software consistency only.
