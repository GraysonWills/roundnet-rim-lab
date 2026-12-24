# Five ways to strike the same toss

In [Rim & lip](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?serve=cut), pick **Cut** and choose **Net return**. Watch the ball leave the index and middle fingers. Switch to **Reverse cut** with the same hand and watch which way it turns. Try **Push** to see how little sideways spin remains when the palm drives through the ball.

## What to watch

- **Cut** sweeps across and up. The index and middle fingers share most of the modeled normal impulse in the clean example.
- **Reverse cut** reverses the sweep and forearm rotation. The ring and little fingers carry more of the load in this particular example. Other players can produce reverse spin with different contact patterns.
- **Drop** relies more on the central palm and a slower hand. The original short target is 10 cm on the server's side of center.
- **Push** is a forward strike with a broad palm contact. A slight downward and lateral brush reduces the spin that the falling, sideways toss can create even against a flat hand. The ball releases freely.
- **Dooley roll** uses the striking-side leg for support. The other leg lifts, the torso bends over the planted side and the low hand sweeps upward. Here the hand turns in the cut direction, with more upward brush and finger curl. The release has both forward and sideways rotation.

The [Roundnet SV Lindenau push and pull drill](https://www.youtube.com/watch?v=2t3J9R7PoB0&t=110s) demonstrates directional hitting near the net. This lab adapts that forward hit to the service line. The push is a proposed drill, with no claim of a standardized competitive serve.

[USA Roundnet](https://www.usaroundnet.org/announcements/nats-2026-toronto-major-preview) identifies the Dooley roll as a serve variation. In [Colin Roundnet's example](https://www.youtube.com/shorts/qBWyq2LIcwQ), watch the free leg rise and the arms separate between roughly 0.55 and 0.85 seconds. One arm finishes high while the other reaches low. The ball is partially hidden at impact. This informed the weight shift and timing. The same-side stance, exact hand path, finger loads and spin are modeling choices. The clip cannot establish those numerical values. For the cut, reverse cut and drop references, see [the original serve study](SERVES.md).

## Model readings

These are fresh runs with a right hand, Premier Spike ball and set, 17° lip and a target 10 cm beyond center. The three spin columns are signed rpm just after hand release. The court axes point forward (+X), to the player's left (+Y) and up (+Z). Top, side and twist refer to rotation about Y, Z and X respectively. Landing distance is measured from the set center.

| Technique | Release speed | Top | Side | Twist | Net entry past center | Landing |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Cut | 7.87 m/s | +180 | +364 | −334 | 10.1 cm | 3.92 m |
| Reverse cut | 7.71 m/s | −32 | −318 | +365 | 10.2 cm | 3.72 m |
| Drop | 5.72 m/s | +125 | −36 | +7 | 10.0 cm | 2.30 m |
| Push | 7.75 m/s | +47 | −6 | −28 | 10.1 cm | 3.68 m |
| Dooley roll | 7.86 m/s | +272 | +495 | −367 | 11.0 cm | 3.96 m |

The push produced **55 rpm total**. A plain palm with the push's starting roll and forward speed, zero brush, zero turn and relaxed fingers produced 125 rpm. The standard flat hit with its upright palm and 6 m/s forward speed produced 147 rpm. All three used the same toss and target. Each initial aim was fitted separately. These numbers describe the combined effects of hand orientation and motion.

**Incoming spin matters.** Keeping the clean cut's hand path fixed and setting incoming sidespin to −150 and +150 rpm yielded +314 and +414 rpm of outgoing sidespin, respectively. At first net contact the ball center shifted from 8.9 cm right of the centerline to 11.3 cm left. The two runs change the shell's initial angular velocity. The earlier toss trajectory remains the reference translational path.

## Why the two targets use different swings

A ball can first touch the mesh well inside the ring, compress it and still strike the far rail. With the original cut speed and palm aim refitted to +10 cm, the ball entered at +9.6 cm and reached the rim about 28 ms later. For the clean examples we adjusted forward hand speed as well as palm pitch and yaw. The cut keeps its lateral sweep, upward brush and finger motion. Its modeled release speed falls from 13.01 to 7.87 m/s. To isolate the lip's effect, **compare the same stroke with the lip enabled and disabled**. Changing target also changes the strike.

The [July 2026 IRF rules](https://www.roundnetfederation.org/official-rules) place the serving line 2.6 m from center, about 7 ft from the rim. Sections 1.2.4–1.2.5, 4.3 and 4.5 cover foot placement, toss travel, return height, direction and landing. Each nominal toss travels 20 cm horizontally, rises 12 cm from release and meets the striking hand on the way down. The ball center at planned contact is 2.28 m from set center and 85 cm above ground. The server must keep all ground contacts behind the line throughout the swing and follow-through.

For these tests, **clean** means a net strike followed by a forward flight with no calculated rim or lip load. All nominal clean runs landed beyond the 1 m no-hit zone. The test flags underside apexes at or above 1.4 m as a review threshold. Real height rulings depend on the receiver's shoulder position and when the ball passes them. The lab cannot certify a legal serve. The rim-test examples deliberately contact the rim and extension.

## Reproduce the comparison

From the project directory, run the following in a recent Node.js version.

```sh
node verify-techniques.mjs
node verify-techniques.mjs --all
node verify-techniques.mjs --refit
node verify-serves.mjs
```

The full check runs 40 clean trajectories and 16 additional push and roll edge trajectories. It crosses both balls, sets and hands, using 17° on Premier Spike and 32° on TITAN. It also runs two flat-hand controls. It checks the incoming toss, handoff to the body editor, all five sliders, impulse balance, digit loads, spin directions, first net contact and rim and lip forces. The refit prints starting palm angles for each hand and ball. The original serve checks protect the opening cut replay keys.

For a custom study, the following uses the same calculation as the incoming spin example.

```js
import {serveInput} from './dist/serve.js';
import {simulate} from './dist/soft-physics.js';
import {spin} from './dist/studio-inputs.js';

const q = serveInput('cut', 'P', 'P', 'R', 17, {clean: true});
for (const preSide of [-150, 0, 150]) {
  const r = simulate({...q, preSide}, false);
  console.log(preSide, spin(r.handExit).side, r.entry?.y);
}
```

[serveInput and serveState](dist/serve.js) take technique, set, ball, hand, angle and options. Push and Dooley default to the clean target. The original cut and reverse default to the far edge and the original drop to the short target. Set `clean: true` for any of the five clean examples. Set `withLip: false` to remove only the extension. Give `modifyStroke` the returned input and slider values to change the hand path without steering the ball. A changed stroke can miss. The [shell solver](dist/soft-physics.js) calculates spin, deformation and forces. Ball stiffness, contact friction, net tension and individual timing remain uncalibrated, so treat the results as testable predictions.
