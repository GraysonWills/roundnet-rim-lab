"""How well could the photos resolve bowing along the mesh-facing wall?"""

import csv
import json
import sys
from pathlib import Path

import numpy as np

import projection

HERE = Path(__file__).resolve().parent


def run():
    for shot in json.loads((HERE / "measurements.json").read_text()):
        projection.PRINCIPAL = shot["principal"]
        projection.RADIUS = 457.2
        for focal in [1100, 1400, 1700]:
            for amplitude in [0, -1.5, 1.5]:
                row = projection.fit_pose(
                    np.array(shot["new"]),
                    np.array(shot["ellipses"]),
                    focal,
                    shot["sign"],
                    (12, 28),
                    bow=amplitude,
                )
                if amplitude == 0:
                    baseline = row["mean_robust_cost"]
                yield dict(
                    frame_s=shot["time"],
                    focal_px=focal,
                    bow_mm=amplitude,
                    mean_robust_cost=row["mean_robust_cost"],
                    change_pct=100 * (row["mean_robust_cost"] / baseline - 1),
                    inner_wall_active=row["inner_other"],
                    n_inner=row["n_edges"] // 2,
                )


if __name__ == "__main__":
    if sys.argv[1:] not in (["--check"], ["--save"]):
        raise SystemExit("Use --check or --save")
    rows = list(run())
    p = HERE / "curvature.csv"
    if sys.argv[1] == "--save":
        with p.open("w", newline="") as stream:
            writer = csv.DictWriter(stream, fieldnames=rows[0], lineterminator="\n")
            writer.writeheader()
            writer.writerows(rows)
    else:
        expected = list(csv.DictReader(p.open()))
        assert len(expected) == len(rows)
        for row, ref in zip(rows, expected):
            for k, v in row.items():
                assert np.isclose(v, float(ref[k]), rtol=1e-4, atol=1e-4), (
                    k,
                    v,
                    ref[k],
                )
        print("Verified", len(rows), "rows")
    for amplitude in [0, -1.5, 1.5]:
        subset = [row for row in rows if row["bow_mm"] == amplitude]
        changes = [row["change_pct"] for row in subset]
        print(
            amplitude,
            "mm",
            min(changes),
            max(changes),
            "percent",
            sum(row["inner_wall_active"] for row in subset),
            "active of",
            sum(row["n_inner"] for row in subset),
        )
