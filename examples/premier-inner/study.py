"""Analyze inside-angle sensitivity of four frames with and without the SE pairs."""

import csv
import json
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np

import projection

HERE = Path(__file__).parent


def one(task):
    shot, points, mask, focal, width, height, radius = task
    projection.PRINCIPAL = shot["principal"]
    projection.RADIUS = radius
    output = []
    cases = [(a, 28) for a in [0, 4, 8, 12, 16, 20]]
    if (width, height, radius) == (46, 54, 457.2):
        cases += [(12, 20), (12, 24)]
    for a, o in cases:
        try:
            projection.section((a, o), width, height)
        except AssertionError:
            continue
        fit = projection.fit_pose(
            points,
            np.array(shot["ellipses"]),
            focal,
            shot["sign"],
            (a, o),
            width,
            height,
        )
        output.append(
            dict(frame_s=shot["time"], mask=mask, inside_radius_mm=radius, **fit)
        )
    return output


def tasks(base_only):
    measured = json.loads((HERE / "measurements.json").read_text())
    for shot in measured:
        t = shot["time"]
        points = np.array(shot["new"])
        se = np.array(shot["se"])
        old = np.asarray(shot["points"])
        se_old = np.all(old[1] >= shot["seed"][:2], axis=1)
        for focal in [1100, 1400, 1700]:
            yield shot, points, "corrected", focal, 46, 54, 457.2
            if t > 20:
                yield shot, points[:, ~se], "corrected-no-SE", focal, 46, 54, 457.2
            if base_only:
                continue
            yield shot, old, "original", focal, 46, 54, 457.2
            if t > 20:
                yield shot, old[:, ~se_old], "original-no-SE", focal, 46, 54, 457.2
            for width, height, radius in [
                (42, 50, 457.2),
                (50, 54, 457.2),
                (46, 50, 457.2),
                (46, 58, 457.2),
                (46, 54, 445.2),
                (46, 54, 469.2),
            ]:
                yield shot, points, "corrected", focal, width, height, radius


if __name__ == "__main__":
    if sys.argv[1:] not in (["--check"], ["--save"], ["--quick"]):
        raise SystemExit("Use --check, --save or --quick")
    quick = sys.argv[1] == "--quick"
    destination = HERE / ("quick.csv" if quick else "fits.csv")
    rows = []
    with ProcessPoolExecutor(max_workers=3) as pool:
        for records in pool.map(one, tasks(quick)):
            rows.extend(records)
            r = records[0]
            if r["mask"].startswith("corrected") and (
                r["width_mm"],
                r["depth_mm"],
                r["inside_radius_mm"],
            ) == (46, 54, 457.2):
                print(
                    r["frame_s"],
                    r["mask"],
                    r["focal_px"],
                    np.round([x["mean_robust_cost"] for x in records], 4),
                    flush=True,
                )
    if sys.argv[1] == "--check":
        expected = list(csv.DictReader(destination.open()))
        assert len(rows) == len(expected)
        for old, new in zip(expected, rows):
            for key, val in new.items():
                if key == "mask":
                    assert val == old[key]
                else:
                    assert np.isclose(float(old[key]), val, atol=1e-4, rtol=1e-4), (
                        key,
                        old[key],
                        val,
                    )
        print("Verified", len(rows), "rows")
    else:
        with destination.open("w", newline="") as stream:
            writer = csv.DictWriter(stream, fieldnames=rows[0], lineterminator="\n")
            writer.writeheader()
            writer.writerows(rows)
        print("Saved", len(rows), "rows")
