# How to compare serve angles

[Watch a cut](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio?serve=cut&target=net&ballId=T&stance=rp&across=-6&snap=3&study=1) · [Watch the roll](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio?serve=dooley&ballId=T&across=-6&snap=3&study=1) · [Download 264 trial summaries](dist/serve-comparisons.csv)

Open **Find a better return** under Rim & lip in Shot studio, then choose **Compare swings**. Choose **Largest turn off the net** to isolate angle, or **Lower joint demand** to see which motion asks less of this model. The balanced ranking is a preference we chose for this experiment. Changing the priority can change the winner.

## What drives the angle

In a right-handed cut the left foot plants, the pelvis starts turning, and the chest brings the hitting shoulder forward. The elbow leads. As the shoulder and forearm rotate, the palm can face one way while the fingertips sweep another. Pressure through the middle of the ball supplies much of the forward push. Friction acting away from its center creates a turning moment. The solver integrates those contact forces at the hand and mesh. The player’s movement is prescribed. Spin and net exit angle are calculated.

**Placement and deflection are different.** A wide landing may come from the original aim. Turn measures the difference between the incoming and outgoing horizontal velocity directions, using the signed angle between the two vectors. A positive value goes left from the server’s perspective. Landing radius measures the distance to net center. The vertical angle describes the ball as it leaves the set. A high rate of spin need not give the largest horizontal turn.

In the Dooley example, the hitting foot is forward. The trunk tilts over that hip, the off arm rises and the striking arm sweeps up and around the ball. The other foot starts its recovery after net contact. This is one interpretation of [the observed movement](STANCES.md). Try **Aim across** with the same hand controls to see how a different part of the net changes the exit.

## Reference results

These are the best balanced trials for the 180 cm, 75 kg right-handed example on a Premier Spike set with an Atlas ball and 17° extension. Each trial aims at the mesh. The reference toss rises 12 cm. The ball center is 85 cm above ground at the planned strike. Positive sidespin is counterclockwise from above. Twist is spin about the direction toward the set. RPM are measured in the simulation at release.

| Replay | Footwork and change | Side / twist rpm | Turn | Peak / landing radius |
| --- | --- | ---: | ---: | ---: |
| [Cut](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio?ballId=T&target=net&stance=rp&across=-6&snap=3) | RP staggered, aim 6 cm right, add 3 rad/s hand turn | +394 / −356 | +5.3° | 1.14 / 4.13 m |
| [Reverse](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio?serve=reverse&ballId=T&target=net&sweep=0.5) | Opposite step, add 0.5 m/s side sweep | −410 / +353 | −3.8° | 1.02 / 4.01 m |
| [Drop](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio?serve=drop&target=net&stance=square&ballId=T&across=9) | Square, aim 9 cm left | −37 / +5 | −0.2° | 0.58 / 2.27 m |
| [Push](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio?serve=push&stance=square&ballId=T) | Square, standard push | −5 / −24 | +0.7° | 0.95 / 3.74 m |
| [Dooley roll](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio?serve=dooley&ballId=T&across=-6&snap=3) | Same side, aim 6 cm right, add 3 rad/s hand turn | +536 / −361 | +4.8° | 0.99 / 4.14 m |

For a pure angle comparison, [aiming the cut 9 cm right](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio?ballId=T&target=net&across=-9) produced 5.4°. The reference player's largest net moment exceeded its illustrative comparison scale on every passing cut, reverse and Dooley trial with this pairing. **Stay within both body references** therefore returns no matches for those three serves. None of the preset loads are measured capacity, safety limits or training instructions. A different build or a measured swing can change the ranking.

The four equipment combinations each have 16 cut, 16 reverse, 12 push, 12 drop and 10 Dooley cases. Across all 264 right-handed trials, 172 met the default screens. The frame profiles and supports differ. The two net presets share assumed stretch, damping, mass and friction until measured independently, which explains the very similar results on clean contacts. Ball models use the best available dimensions and estimated material properties. Tests of both hands are described in [TECHNIQUES.md](TECHNIQUES.md).

## How the model works

- Footwork, stature and arm span affect pose and reach. We estimate the change in striking shoulder velocity from positions 5 ms before and after nominal touch, relative to the default stance. That difference translates the hand during contact. A span change scales the arm-relative speed assuming unchanged angular speed. These approximations preserve the nominal intercept. The net target re-aims the palm using isolated trials when the inputs change. Rim tests hold palm angles fixed unless the aim is moved.
- The search keeps the selected hand, equipment and body profile, starts from the named stroke and varies footwork, sweep, hand turn, curl speed, pace and placement within a small candidate list. Dooley keeps the same-side plant. It does not exhaust all possible movements. [Source and precise scoring weights](dist/compare.js).
- Screen out unresolved releases or landings, frame or lip contact, a toss shorter than 10 cm, a target miss above 5 cm, invalid support, reach error above 2 mm, hand bend above 90° at impact, a landing short of 52 cm forward or a post-release peak above 1.4 m. Peak is underside height above ground. The last two values are experiment choices. Sampled toe positions check foot contact, without refereeing every foot fault or side pocket. See [IRF rules, section 4.5](https://www.roundnetfederation.org/s/FINAL-IRF-Rulesset_-July-2026-1.pdf#page=10).
- Cut scores reward the intended sidespin and twist, heading change and return speed, with a penalty for excess height. The drop favors a short low return. The push rewards speed with little spin. The balance score subtracts costs for range, moment demand and high implied traction. Other ranking choices use just the named metric after screening. Values above 100% exceed the illustrative reference. Toggle the stricter comparison to exclude them.
- **Player build** sets movement range and moment references. Mass changes inertial loading. The wrist example varies a hypothetical opposing pull and muscle area to demonstrate force sharing. It does not infer individual muscle strength from a flight path. [Body load calculations, sources and limitations](LOADS.md).

## Repeat the study

From the repository root, after installing dependencies, run the following in a POSIX shell. The default 17° summaries speed up the first comparison. Custom inputs run in browser workers and selected rows always replay the actual solver.

```sh
mkdir -p output
for set in P T; do
  for ball in P T; do
    for shot in cut reverse drop push dooley; do
      node examples/compare-swings.mjs "$shot" "$set" "$ball" R > "output/$set$ball-$shot.log"
    done
  done
done
node examples/cache-comparisons.mjs output/PP- output/PT- output/TP- output/TT-
node examples/export-comparisons.mjs
npm run build
node verify-comparisons.mjs
```

Use L instead of R for left-handed trials. Recompute the logs after any change to the solver, landmarks or score. The summary packer tags results with the current source version, so only pass it logs produced with that version. The browser checks the version and inputs before using an existing summary.
