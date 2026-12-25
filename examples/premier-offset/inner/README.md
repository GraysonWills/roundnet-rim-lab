# Checking the inside slope

These six tools compare only the straight inside face of a detached Premier Spike rim. The 12° gauge matches the P06 estimate. The others test 0°, 4°, 8°, 16° and 20°. The foot points to the right, under the rim. The numbers measure degrees from vertical, independent of the ramp dial.

1. Print the six STL files on their broad backs with the numbers facing up. Use 100% scale in millimeters and no supports. For a Bambu printer try PLA, a 0.4 mm nozzle and 0.2 mm layers. Each part should measure 38 × 36 × 4 mm after cooling. Check the first layer for a flared edge.
2. Choose a bare section away from hooks, legs and seams. Face the rail end with the net side to your left. Keep the gauge on the mesh side of the rim. With IN upright, put the short foot under the flat underside. Keep the gauge square across the rim. Slide toward the rail gently while keeping the foot flat.
3. Shine a light behind the sloping edge. An even fit from 10 to 30 mm above the underside suggests a match. A gap at the top indicates a steeper rail. A gap at the bottom indicates a shallower rail. Stop if a hook, curved base or molding feature interferes. Try several locations on more than one segment.
4. Measure the actual horizontal change over that 20 mm rise against a square. The expected changes are 0 mm at 0°, 1.40 mm at 4°, 2.81 mm at 8°, 4.25 mm at 12°, 5.73 mm at 16° and 7.28 mm at 20°. If the face curves, record both heights and a third point halfway up. Photograph the end with a ruler in the same plane.

These are untested comparison tools. Never play with them installed. They do not verify the opposite wall, crown, socket, clamp fit, safety or load capacity. A different slope requires refitting the clamp.

The STEP solids are editable. Run `python3 -B make.py` with CadQuery 2.6.1, NumPy and trimesh to rebuild the ZIP in the working directory. The checks reopen each STEP and STL, check the reference contact and confirm the slope on the print mesh.
