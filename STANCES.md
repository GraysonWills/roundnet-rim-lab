# How the serve starts

[Try the same-side roll](https://graysonwills.github.io/roundnet-rim-lab/studio.html?serve=dooley&target=net) or [the push from a power stance](https://graysonwills.github.io/roundnet-rim-lab/studio.html?serve=push&target=net&stance=power). Pause just before contact to compare the lead knee, rear heel, shoulder turn and the space between the striking elbow and ball. Change hands to see the same sequence reflected across the centerline.

## Five starting positions

The foot positions below describe a right-handed player at contact. For a left-handed player, swap left and right. The distances are model inputs for the 180 cm reference athlete. They measure toe separation **toward the net**, independent of stance width.

| Setting | Footwork | What changes in the swing |
| --- | --- | --- |
| Opposite step, `classic` | Left foot steps out and ends 421 mm ahead of the right. | The pelvis travels toward the lead knee and starts rotating before the shoulders. |
| Square, `square` | Both toes start level and 526 mm apart. | The player can use either hand from the same foot alignment. The hips turn through a smaller angle. |
| RP, `rp` | Left toe starts 169 mm ahead. | A modest stagger allows a short shift onto the front leg. |
| Power, `power` | Left toe starts 492 mm ahead. The rear shoe points more sideways. | The rear knee bends more during preparation. A deeper hip and shoulder turn unwinds through the strike. |
| Same side, `same` | Right toe starts 359 mm ahead. | The pelvis shifts over the striking leg, the trunk tilts to that side and the opposite arm balances the stroke. |

The **push** has a compact backswing. Its bent elbow extends forward and the palm follows the outgoing ball. The **Dooley-inspired roll** uses the same-side stance, a lateral arm swing, a raised balancing arm and a wrap across the torso. A steep brush allows the striking elbow to rise. Pinning that elbow below the shoulder would ask for more wrist bend in this model. The trailing foot comes forward after net contact. The hand and ball solver still determines the resulting spin.

## Footage and limits

- [How To Roundnet’s RP demonstration near 2:15](https://www.youtube.com/watch?v=EzonIHku9w8&t=135s) shows the modest stagger and across-body finish. [Its BHAD demonstration near 2:33](https://www.youtube.com/watch?v=8JwkcJNEkEg&t=153s) shows a more side-on setup. The side-on power option uses the hip-rotation cue in the [Spikeball Curriculum Guide, lesson 3](https://resources.finalsite.net/images/v1758029166/ccsohus/wjclnsfhbk0syffusczo/Spikeball_Curriculum_Guide.pdf#page=11). The square and power labels describe the modeled footwork. Neither claims an exact mapping to a named instructor’s method.
- [Greer Roundnet, about 0.60–1.20 s](https://www.youtube.com/shorts/0SHpUTqByMA) shows the wide base, elbow lead and forward recovery. [Colin Roundnet, about 0.70–1.20 s](https://www.youtube.com/shorts/qBWyq2LIcwQ) shows the side bend and opposing arm action. A single angle can hide which hand touches the ball. Same-side support is an explicit design assumption for this study.
- [IRF rules, July 2026, §§4.5.2, 4.5.4 and 4.5.5](https://www.roundnetfederation.org/s/FINAL-IRF-Rulesset_-July-2026-1.pdf#page=10) motivate the fixed toe pivots. The pivot foot maintains ground contact through net contact. After stepping, so does the other foot. The model keeps heel and toe landmarks outside the 2.6 m line during recovery. It does not check the full shoe footprint, sliding, balance or every service fault.

The footage informed sequencing. All distances, joint targets, timing curves and load estimates require measurement against synchronized video and force data. An animated joint path cannot establish that the movement is comfortable, safe or achievable by a particular player. Extreme height, arm span, toss or brush combinations can exceed the modeled reach or wrist range. Check the warnings before interpreting any result.

## Reusing the rig

Call `kinematics(s, q, r.entry?.time)` with the simulated first net contact in seconds relative to the start of shell integration. Sample the returned rig with `.at(t)`. The ball and the illustrated palm share the same prescribed contact geometry whenever the target is reachable. Outside that interval, the rig interpolates upper-arm and forearm directions and preserves the segment lengths. The shoulder path also enters the velocity calculation for modified service setups in [movement.js](dist/movement.js).

- `s.hand` is `R` or `L`. The underlying reference points toward the net along positive X, left along positive Y and up along positive Z. The left-handed version reflects lateral coordinates and swaps anatomical labels.
- `s.stance` selects the table entry. Either `s.style === 'roll'` or the Dooley stroke forces `same`. The pose reports `stance`, `striking` and `planted`. The last identifies the front foot, or `both` in the square position. Read each foot’s `grounded` flag for instantaneous toe contact.
- `s.height` and optional `s.armSpan` are in centimeters. The span defaults to height. A span difference of 6 cm adds 3 cm to each shoulder-to-wrist chain, distributed in the 329:277 upper-arm to forearm ratio. The rig limits the span adjustment to ±5% of height. Hand surfaces remain unchanged. This adjusts relative reach without fitting an individual skeleton.
- The roll recovery starts 16 ms after the supplied net event, with a lower limit of 160 ms from simulation start. If the event is missing, the animation assumes 650 ms. Its 279 ms recovery arc is an estimate. Using a real or simulated net event avoids releasing a foot on a guessed schedule.

Run `node verify-stance.mjs` from this directory. It exercises both hands, both ball models and two targets across the 21 stroke and stance combinations. It checks toe placement through the supplied net time, recovery, mirrored landmark positions, segment lengths, arm-span limits and alignment with the hand model. The checks compare prescribed motions. They do not establish agreement with a real athlete.
