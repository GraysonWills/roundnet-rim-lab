# Roundnet Rim Lab

[Explore the 3D model](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/) · [Compare the two rolls](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/#flight) · [Open Shot Studio](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html) · [GitHub Pages mirror](https://graysonwills.github.io/roundnet-rim-lab/)

[Open Serve Lab in Shot Studio](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?lab=cut) · [Serve Lab guide and results](SERVE-LAB.md) · [Try a low hit](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?shot=cut&low=1#contact)

This browser-based prototype models a clip-on, adjustable ramp for existing Premier Spike and Spikeball TITAN sets. It is an independent design exercise. The assemblies are visual references and physical fit needs verification.

[Try a full-body swing](https://graysonwills.github.io/roundnet-rim-lab/motion.html) · [Adapting the lab](ADAPTING.md) · [Movement model and calibration](MOVEMENT.md) · [Hand anatomy](HAND.md)

[Current CAD and print files](https://graysonwills.github.io/roundnet-rim-lab/downloads.html) · [Older designs](https://graysonwills.github.io/roundnet-rim-lab/downloads.html?view=archive) · [Rebuild the net assemblies](CAD.md)

[See the six-view fit](examples/premier-slope-grid/README.md) · [Check the inner wall](examples/premier-inner/README.md) · [Compare the Premier profiles](dist/Premier-profile.svg) · [Inspect Premier P07](https://graysonwills.github.io/roundnet-rim-lab/#premier) · [Clamp seat](https://graysonwills.github.io/roundnet-rim-lab/#premier-clamp) · [Fit checks and parts](PREMIER.md)

[Compare 264 swings](COMPARISONS.md) · [Stances](STANCES.md) · [Push and Dooley](TECHNIQUES.md) · [Forces and anatomy](LOADS.md)

[Compare the rim and lip](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?serve=cut) · [Serve techniques and tests](SERVES.md) · [Editable Blender scene and player](https://graysonwills.github.io/roundnet-rim-lab/downloads.html#rig) · [Editing the rig](BLENDER.md)

## Premier Spike P07

The clamp follows a 7° inside and 31° outside wall measured from vertical. Both slopes come from photo fitting. The assumed socket leaves only 0.98 mm of wall in the model. Start with the [inside](dist/Premier-inner-tools.zip) and [outside](dist/Premier-slope-tools.zip) gauges. Use both P07 jaws and the six matching pads. The lip still has five separate settings.

In the [17° right-handed cut example](ADAPTING.md), the modeled peak rose from 1.310 m to 1.799 m. The projected landing distance from center changed from 3.985 m to 3.885 m. This is one shot with a matched Premier ball. [Contact assumptions](REPLAY.md#premier-rail-revision) can change which angle performs best. [Serve Lab](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?lab=cut&mode=fly&example=lip) and the [Blender downloads](https://github.com/GraysonWills/roundnet-rim-lab/releases/tag/p07-serve-lab) now use the same P07 hardware at 17°.

## Try it

1. **3D model** opens first. Watch the dial change angle, then see the Atlas ball on a Premier Spike set. Touch the view to stay on the dial. Choose **Watch dial adjustment** to replay it. **CAD files** includes current and archived designs.
2. **Roll simulation** opens with a hand-free comparison. Gold follows the ball with the lip and dashed blue follows the original rim. Change the set, ball or lip angle. Use Match set for the original pairing. Choose Rim for a close look at grip. Expand Shot, spin & surface to change the incoming ball or Spin, forces & court rules to inspect the numbers.
3. **Shot Studio** opens on **Rim & lip**. Try a cut, reverse cut, drop, push or Dooley roll on either set. Replay a contact or change the swing. Under this tab, choose **Hand settings** to adjust incoming spin, strike location and grip, or **Full body** to explore the toss, footwork and joint motion. The poses and tissue paths are illustrative.

The second Shot Studio tab, [Serve Lab](SERVE-LAB.md), starts with a real-time cut at 1× speed. Change the hand, ball or number of active fingers. The fixed setup has one 17° P07 lip on the far side of the Premier Spike set. Choose **Watch a lip hit** to compare a cut with the same release on a bare rim. Spin direction starts hidden. Choose **Guided** to slow down at contact. With reduced motion enabled, press **Play** to start.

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

Run `node examples/check-swing.mjs "/path/to/chromium" http://localhost:8080/` to exercise the Serve Lab replays, small screens, sharing, spin toggle and real-time playback. See [how to change the lab](ADAPTING.md#serve-lab) to regenerate the simulation files.

To test the dial animation and Rim & lip contact sequence in a browser, run `node examples/check-serves.mjs "/path/to/chromium" http://localhost:8080/` against the served site. Use `examples/check-views.mjs` with the same arguments for the roll and editor checks.

[Engineering notes](REPLAY.md) describe the solver, cache generation and older controlled studies. The two original generators that depend on the separate CAD workspace are excluded from the public snapshot. Their compiled inputs are included.

## What is measured and what is estimated

- [IRF rules](https://www.roundnetfederation.org/official-rules) provide the court and reference drop test. Studio damping is fitted to a 50 cm rebound above the net after a centered 1.5 m drop. The older angle grids retain their own assumptions.
- [Premier Spike](https://www.premierspike.com/products/replacement-netting) describes nylon replacement mesh. [Spikeball](https://www.spikeball.com/products/titan-set-net) identifies a TITAN-specific net. Its fiber and the exact weave, cord stiffness and seat dimensions on both sets remain uncertain.
- The hand moves through prescribed joint angles and body rotation. Contact, deformation and spin are simulated. Player measurements, tissue response, lateral foot loads and dynamic legality checks are outside the model. Finger-group settings start with a gentle strike. All digits remain available for contact.
- Brand names and marks identify the illustrated reference products. This project has no manufacturer affiliation.
