# Checking the outside slope

These three tools compare only the straight outside face of a detached Premier Spike rim. The 20° gauge matches the current P05 estimate. The 24° and 28° gauges test steeper alternatives. The numbers measure degrees from vertical, independent of the ramp dial.

1. Print the three STL files on their broad backs with the numbers facing up. Use 100% scale in millimeters and no supports. For a Bambu printer try PLA, a 0.4 mm nozzle and 0.2 mm layers. Each part should measure 38 × 36 × 4 mm after cooling. Check the first layer for a flared edge.
2. Choose a bare section away from hooks, legs and seams. Face the rail end with the net side to your left. With the number upright, put the short foot under the flat underside. Keep the gauge square across the rim. Slide toward the rail gently while keeping the foot flat.
3. Shine a light behind the sloping edge. An even fit from 10 to 30 mm above the underside suggests a match. A gap at the top indicates a steeper rail. A gap at the bottom indicates a shallower rail. Stop if a hook, curved base or molding feature interferes. Try several locations on more than one segment.
4. Measure the actual horizontal change over that 20 mm rise against a square. The expected changes are 7.28 mm at 20°, 8.90 mm at 24° and 10.63 mm at 28°. If the face curves, record both heights and a third point halfway up. Photograph the end with a ruler in the same plane.

These are untested comparison tools. Never play with them installed. They do not verify the opposite wall, crown, socket, clamp fit, safety or load capacity. A different slope requires refitting the clamp.

The STEP solids are editable. Run `python3 -B make.py` with CadQuery 2.6.1, NumPy and trimesh to rebuild the ZIP in the working directory. The checks reopen each STEP and STL, check the reference contact and confirm the slope on the print mesh.
