# Three shots from the service line

Open [Rim & lip](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?serve=cut) in Shot studio. The [Serve Lab](SERVE-LAB.md) opening replay has its own hand and net model. The settings and numbers below refer to Rim & lip. The cut and reverse cut are deliberately aimed near the far rim to study the extension. The drop shows a softer shot that can miss it completely. These are proposed technique examples. The lab does not officiate serves.

## What to watch

- **Cut.** Follow the upper palm into contact. The fingers curl around the ball as the hand sweeps across and up. The index and middle fingers stay loaded after the palm lets go. Watch for rotation around the direction of travel as well as ordinary sidespin.
- **Reverse cut.** The player uses the same hand, with a different starting orientation. The sweep and the roll of the hand turn the other way. In this example the ring and little fingers finish the contact. Both sidespin and forward-axis spin reverse.
- **Drop.** The hand approaches with less speed, a more central contact and less sideways motion. A larger share of the normal impulse comes from the palm. This example still produces some spin. It aims 10 cm short of center to produce a shorter return.

These are three ways to produce different outcomes. Individual players use other contacts and grips. Pronating the forearm, flexing the fingers and turning the torso are separate motions. The modeled hand roll is a rotation around its surface normal. It does not identify how much of that rotation came from the shoulder, forearm or wrist in any particular player.

## Distances and timing

The [IRF rules, July 2026, §§1.2.4 and 4.3](https://www.roundnetfederation.org/s/FINAL-IRF-Rulesset_-July-2026-1.pdf#page=3) place the service line 2.6 m from center, approximately 7 ft from the set edge. The line governs ground contact. The player can reach forward. The modeled ball center at the planned hit is 2.28 m from center and 85 cm above ground. All three examples use a 12 cm toss rise and 20 cm of horizontal travel. Toss release precedes contact by about 280 ms. Incoming translational speed comes from a drag-and-gravity trajectory. The reference toss starts with zero spin.

The cuts aim 36 cm past center. The ball travels from hand to net in roughly 0.22 s. In the default case, the mesh, rim and lip start carrying load within about 9 ms of one another. That interval can pass between display frames at normal speed. Use the close-up replay to separate the events.

## How spin is calculated

[serve.js](dist/serve.js) sets the hand path and feeds the initial conditions to [the shell solver](dist/soft-physics.js). All 67 contact pads remain active. The internal `touch: 'palm'` setting permits upper-palm contact and full finger motion. For the cuts a 22 mm offset, initial curl and changing finger angles bias the hand toward rolling onto the digits. A single finger can miss the ball or fail to propel it the full distance.

Every step, normal pressure and sliding friction produce forces on the deforming shell. Each force contributes torque through its offset from the center. The solver integrates angular momentum and calculates angular velocity from the moving shell. The following are model outputs with Premier Spike equipment, a right hand and a 17° lip.

| Shot | Release speed | Top rpm | Side rpm | Twist rpm | Landing from center |
| --- | ---: | ---: | ---: | ---: | ---: |
| Cut | 13.01 m/s | +224 | +389 | −436 | 5.68 m |
| Reverse cut | 12.51 m/s | +35 | −390 | +390 | 5.21 m |
| Drop | 5.25 m/s | +128 | −37 | +8 | 1.74 m |

The court axes point forward toward the net (+X), to the player's left (+Y) and upward (+Z). Top, side and twist are the signed rotations around Y, Z and X respectively. Negative twist appears counterclockwise to a server looking down +X. Mirroring the stroke reverses side and twist while preserving the topspin direction. The simulated pip pattern introduces small asymmetries. These axes stay fixed to the court through the shot.

In the default cut the index contributes roughly 26% of the hand's total normal impulse and the middle finger about 19%. The reverse cut shifts about 48% to the ring and little fingers together. Those percentages describe how the normal load is shared. They do not measure each finger's share of the spin.

### Hold the other hand inputs fixed

On the cut, open **Change the swing** and set **Finger curl speed** to zero. This holds the fingers at their starting curl and keeps the hand rolling. Watch the Fingers replay, check Spin and finger contact, then reset the swing and try Remove wrist turn.

For the same cut, removing hand roll alone reduces the twist magnitude from 436 to 44 rpm. Removing lateral sweep alone reduces sidespin from 389 to 132 rpm. Removing finger flick alone gives 437 rpm of twist and 407 rpm of sidespin. Finger contact and added finger motion have different effects. In particular, faster finger flexion does not always increase spin.

Run the following from the repository root with `node --input-type=module` to reproduce these isolated hand trials.

```js
import {serveInput} from './dist/serve.js';
import {simulate} from './dist/soft-physics.js';
import {spin} from './dist/studio-inputs.js';
for (const change of [{}, {twist:0}, {side:0}, {flick:0}]) {
  const result = simulate({...serveInput(), ...change, probe:true}, false);
  console.log(change, spin(result.handExit));
}
```

## Evidence and limits

- [The Pocket's cut breakdown](https://the-pocket.beehiiv.com/p/bologna-bologna) describes upper-palm contact, a fingertip finish and a corkscrew component. The [three finger variations](https://www.youtube.com/shorts/lJaOkd-6l58) around 4.6–5.0 s show the hand sweeping over the ball with different fingers emphasized.
- [How to Roundnet's reverse cut](https://www.youtube.com/watch?v=mLsGPo3sFCQ&t=49s) shows a side-on setup and raised striking arm around 49–50 s. [The drop tutorial](https://www.youtube.com/watch?v=P6VG1OWh1tA) provides a reference for the soft variation. The exact finger loads, release speeds, spin axes and joint angles here are simulation estimates. The clips lack the views and measurements to recover all those quantities.
- A player-specific fit would require synchronized, calibrated views of a marked ball and arm, the toss and hand position through release, and measured shell, grip and mesh properties. A ball path alone cannot identify a unique joint sequence. See [movement assumptions](MOVEMENT.md) and [hand anatomy](HAND.md).

## Reproduce the setup

Use `serveState(kind,host,ballId,hand,angle,extras)` for the toss and body, then pass `serveInput` with the same arguments straight to `simulate`. Use `'cut'`, `'reverse'` or `'drop'`, equipment letters `'P'` or `'T'` and hand `'R'` or `'L'`. Set `{withLip:false}` to remove the attachment for comparison. Apply experimental changes to the returned inputs before simulating. Each starting angle is fixed so a changed stroke can miss.

- `node verify-serves.mjs` checks the three reference strokes.
- `node verify-serves.mjs --all` checks 40 trials across both hands and four equipment combinations, using 17° and 32° for the cuts and 17° for the drops.
- `node verify-serves.mjs --refit` prints the initial pitch and yaw from fresh isolated aim trials. The table stores only the starting angles. Fitting depends on the ball and the hand before reaching the set, so either frame uses the same angles. Refit after changing the swing, toss, shell or air solver, then regenerate the opening replays with `node cache-serves.mjs` and rebuild.
