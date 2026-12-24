# Roundnet Rim Lab

[Open Serve Lab in Shot Studio](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html) · [GitHub Pages mirror](https://graysonwills.github.io/roundnet-rim-lab/studio.html) · [Serve Lab guide and results](SERVE-LAB.md)

[Compare the two rolls](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/) · [Explore the 3D model](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/#model) · [Try a low hit](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?shot=cut&low=1#contact)

This browser-based prototype models a clip-on, adjustable ramp for existing Premier Spike and Spikeball TITAN sets. It is an independent design exercise. The assemblies are visual references and physical fit needs verification.

[Try a full-body swing](https://graysonwills.github.io/roundnet-rim-lab/motion.html) · [Adapting the lab](ADAPTING.md) · [Movement model and calibration](MOVEMENT.md) · [Hand anatomy](HAND.md)

[Current CAD and print files](https://graysonwills.github.io/roundnet-rim-lab/downloads.html) · [Older designs](https://graysonwills.github.io/roundnet-rim-lab/downloads.html?view=archive) · [Rebuild the net assemblies](CAD.md)

[Inspect Premier P03](https://graysonwills.github.io/roundnet-rim-lab/#premier) · [Clamp seat](https://graysonwills.github.io/roundnet-rim-lab/#premier-clamp) · [Fit checks and parts](PREMIER.md)

[Compare 264 swings](COMPARISONS.md) · [Stances](STANCES.md) · [Push and Dooley](TECHNIQUES.md) · [Forces and anatomy](LOADS.md)

[Compare the rim and lip](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?serve=cut) · [Serve techniques and tests](SERVES.md) · [Editable Blender scene and player](https://graysonwills.github.io/roundnet-rim-lab/downloads.html#rig) · [Editing the rig](BLENDER.md)

## Try it

1. **Roll simulation** opens with a hand-free comparison. Gold follows the ball with the lip and dashed blue follows the original rim. Change the set, ball or lip angle. Use Match set for the original pairing. Choose Rim for a close look at grip. Expand Shot, spin & surface to change the incoming ball or Spin, forces & court rules to inspect the numbers.
2. **3D model** opens on the dial changing angle, then reveals the Atlas ball on a Premier Spike set. Explicit equipment links retain your pairing. Touch the view to stay on the dial. Choose Watch dial adjustment to see the mechanism move. CAD files links to the current and archived designs.
3. **Shot studio** opens [Serve Lab](SERVE-LAB.md) with a sideways toss and a cut. Use Hand contact for a close-up or Net & spin to compare the bounce against the dashed approach. Spin direction is optional and starts off. Try both hands, both balls, four serves and one to three active fingers. These examples use a Premier Spike reference net without the extension. The sharp strokes explore strong turns with estimated mesh grip.
4. **Rim & lip** plays a real-time cut from the seven-foot line, then replays rim, net and hand contact in slow motion. Use the chapters to replay a moment. Try the reverse cut, drop, push or Dooley roll, change footwork and the striking hand, or isolate one contribution under Change the swing. A missed surface has no replay. The pressure map and anatomy selector use the same shot. With reduced motion enabled, playback starts paused.
5. **Hand settings** is a separate experiment. Choose a spin, contact pattern and hand. Spin before contact adds an initial rotation on any of three axes. The low-hit shortcut puts the ball center 14 inches from the middle, with a two-inch gap under the ball. Use Contact to set the aim point or fix the hitter’s position. Open More shot settings for inflation, grip, temperature and ground type.
6. **Full body** carries the demonstrated serve and swing edits into the toss and joint editor. Selecting a movement starts a fresh low toss, high toss, Dooley-inspired study or low rally. Switch between the player, skeleton, muscles, ligaments and nerves. Open Body mechanics to trace a muscle path through the swing. The poses and tissue paths are illustrative. Targets compares a small set of candidate swings.

## Build on this project

Start with [two working experiments](ADAPTING.md). Run `node examples/compare-lip.mjs P` for a matched equipment comparison, or `node examples/test-weave.mjs` for a custom ball and three nets. The [movement guide](MOVEMENT.md) explains how to vary toss height independently, extend the pose model, change the target search and check your results.

The source includes the viewers, simulation code, assets and tests. The built app in `dist` has no server-side code, sign-in or private data dependency. Browser storage is local. Use a browser with WebGL 2, module workers and gzip decompression.

## Run from the checkout

Serve the built files over HTTP with Python 3.

```sh
python3 -m http.server 8080 --directory dist
```

Open [localhost](http://localhost:8080). For reproducible simulation and compression checks, use Node 23.9.0 and npm. Some tests compare floating-point output exactly. Node 26.5.1 produced small differences in the hand-release check.

```sh
npm ci
npm run build
npm test
npm run test:extended
```

Run `node examples/check-swing.mjs "/path/to/chromium" http://localhost:8080/` to exercise the Serve Lab replays, small screens, sharing, spin toggle and guided playback. See [how to change the lab](ADAPTING.md#serve-lab) to regenerate the simulation files.

To test the dial animation and Rim & lip contact sequence in a browser, run `node examples/check-serves.mjs "/path/to/chromium" http://localhost:8080/` against the served site. Use `examples/check-views.mjs` with the same arguments for the roll and editor checks.

[Engineering notes](REPLAY.md) describe the solver, cache generation and older controlled studies. The two original generators that depend on the separate CAD workspace are excluded from the public snapshot. Their compiled inputs are included.

## What is measured and what is estimated

- [IRF rules](https://www.roundnetfederation.org/official-rules) provide the court and reference drop test. Studio damping is fitted to a 50 cm rebound above the net after a centered 1.5 m drop. The older angle grids retain their own assumptions.
- [Premier Spike](https://www.premierspike.com/products/replacement-netting) describes nylon replacement mesh. [Spikeball](https://www.spikeball.com/products/titan-set-net) identifies a TITAN-specific net. Its fiber and the exact weave, cord stiffness and seat dimensions on both sets remain uncertain.
- The hand moves through prescribed joint angles and body rotation. Contact, deformation and spin are simulated. Player measurements, tissue response, lateral foot loads and dynamic legality checks are outside the model. Finger-group settings start with a gentle strike. All digits remain available for contact.
- Brand names and marks identify the illustrated reference products. This project has no manufacturer affiliation.
