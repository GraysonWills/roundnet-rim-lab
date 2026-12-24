# Roundnet Rim Lab

[Explore the 3D model](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/) · [Try a low hit](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html?shot=cut&low=1#contact) · [Build a set](https://roundnet-rim-lab.lunar-bead-7988.chatgpt.site/studio.html#build)

This browser-based prototype models a clip-on, adjustable ramp for existing Premier Spike and Spikeball TITAN sets. It is an independent design exercise. The assemblies are visual references and physical fit needs verification.

[Try Movement lab](https://graysonwills.github.io/roundnet-rim-lab/motion.html) · [Adapting the lab](ADAPTING.md) · [Movement model and calibration](MOVEMENT.md)

[Current CAD and print files](https://graysonwills.github.io/roundnet-rim-lab/downloads.html) · [Older designs](https://graysonwills.github.io/roundnet-rim-lab/downloads.html?view=archive) · [Rebuild the net assemblies](CAD.md)

[Inspect Premier P03](https://graysonwills.github.io/roundnet-rim-lab/#premier) · [Clamp seat](https://graysonwills.github.io/roundnet-rim-lab/#premier-clamp) · [Fit checks and parts](PREMIER.md)

## Try it

1. Orbit the 3D model, inspect the rim and dial, or separate the parts in Exploded.
2. In Shot studio, pick a spin and a hand. Use Match set for the original pairing or select Big Ball or Atlas to keep it across net changes. The low-hit shortcut places the ball center 14 inches from the middle, with a two-inch gap under the ball. Contact lets you tap the mesh, fix the hit location, or choose the palm angles directly.
3. Use Full net to see the one-meter no-hit zone and a stationary stance. Compare the target, first contact and peak load. The spin axis and per-finger load shares come from the deforming shell simulation.
4. In Build a set, change the active net radius, cord density, gauge, material, tension and damping. Change the ball diameter, pressure, shell, mass and grip. Test the rebound or save a build in your browser. Copy shot link includes the settings without the build name.
5. In Movement lab, try a low toss, high toss, Dooley roll or low rally. Compare skeleton, muscle and motor command views. Targets searches for a speed and spin combination and replays the closest tested swing.

## Build on this project

Start with [two working experiments](ADAPTING.md). Run `node examples/compare-lip.mjs P` for a matched equipment comparison, or `node examples/test-weave.mjs` for a custom ball and three nets. The [movement guide](MOVEMENT.md) explains how to vary toss height independently, extend the pose model, change the target search and check your results.

The source includes the viewer, two physics models, assets and tests. The built app in `dist` has no server-side code, sign-in or private data dependency. Browser storage is local. Use a browser with WebGL 2, module workers and gzip decompression.

## Run from the checkout

Serve the built files over HTTP with Python 3.

```sh
python3 -m http.server 8080 --directory dist
```

Open [localhost](http://localhost:8080). For source builds, use Node 23.9 or newer and npm.

```sh
npm ci
npm run build
npm test
npm run test:extended
```

[Engineering notes](REPLAY.md) describe the solver, cache generation and older controlled studies. The two original generators that depend on the separate CAD workspace are excluded from the public snapshot. Their compiled inputs are included.

## What is measured and what is estimated

- [IRF rules](https://www.roundnetfederation.org/official-rules) provide the court and reference drop test. Studio damping is fitted to a 50 cm rebound above the net after a centered 1.5 m drop. The older angle grids retain their own assumptions.
- [Premier Spike](https://www.premierspike.com/products/replacement-netting) describes nylon replacement mesh. [Spikeball](https://www.spikeball.com/products/titan-set-net) identifies a TITAN-specific net. Its fiber and the exact weave, cord stiffness and seat dimensions on both sets remain uncertain.
- The hand moves through prescribed joint angles and body rotation. Contact, deformation and spin are simulated. Player measurements, tissue response, lateral foot loads and dynamic legality checks are outside the model. Finger-group settings start with a gentle strike. All digits remain available for contact.
- Brand names and marks identify the illustrated reference products. This project has no manufacturer affiliation.
