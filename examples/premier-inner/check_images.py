"""Optical edge extraction in radial image coordinates. No CAD prior."""

import csv
import hashlib
import io
import json
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from scipy.optimize import least_squares

HERE = Path(__file__).resolve().parent


def frame(shot):
    # Retry partial range responses from the public CDN. Never accept a different frame.
    for attempt in range(3):
        try:
            return decode(shot)
        except (subprocess.SubprocessError, OSError):
            if attempt == 2:
                raise


def decode(shot):
    source = shot["url"]
    if not source.startswith("https://www.premierspike.com/cdn/shop/videos/"):
        raise ValueError(source)
    data = subprocess.check_output(
        [
            "ffmpeg",
            "-nostdin",
            "-loglevel",
            "error",
            "-ss",
            str(shot["time"]),
            "-i",
            source,
            "-an",
            "-frames:v",
            "1",
            "-vcodec",
            "png",
            "-f",
            "image2pipe",
            "-",
        ],
        timeout=120,
    )
    im = np.asarray(Image.open(io.BytesIO(data)).convert("RGB"))
    if hashlib.sha256(im.tobytes()).hexdigest() != shot["sha256"]:
        raise ValueError("Unexpected frame hash. Verify source file and decoder.")
    return im.astype(float)


def extract_edges(img, cx, cy, rx, ry, angle, level=155, spread=48):
    # Probe 786 rays. Reject clipped, very narrow or very broad white spans.
    theta = np.arange(0, np.pi * 2, 0.008)
    rot = np.array([[np.cos(angle), -np.sin(angle)], [np.sin(angle), np.cos(angle)]])
    x, y = rot @ np.array([rx * np.cos(theta), ry * np.sin(theta)])
    radii = np.arange(0.72, 1.26, 0.002)
    xx = cx + x[:, None] * radii
    yy = cy + y[:, None] * radii
    white = (img.min(-1) > level) & (img.max(-1) - img.min(-1) < spread)
    mask = ndi.map_coordinates(white, [yy.ravel(), xx.ravel()], order=0).reshape(
        xx.shape
    )
    mask = ndi.binary_closing(mask, np.ones((1, 6)))
    mask = ndi.binary_opening(mask, np.ones((1, 6)))
    inner = mask.argmax(1)
    outer = mask.shape[1] - 1 - mask[:, ::-1].argmax(1)
    width = radii[outer] - radii[inner]
    ok = (inner > 1) & (outer < len(radii) - 2) & (width > 0.04) & (width < 0.25)
    xy = np.array(
        [[[xx[i, j[i]], yy[i, j[i]]] for i in np.where(ok)[0]] for j in [inner, outer]]
    )
    if xy.shape[1] < 250:
        raise RuntimeError("Too few candidate points. Check video source or framing.")

    # Ellipse fits only initialize the pose. The physical fit uses the raw edges.
    fits = []
    for points in xy:

        def residual(p):
            a, b, aa, bb, g = p
            if aa <= 0 or bb <= 0:
                return np.full(len(points), 1e6)
            X, Y = (
                np.array([[np.cos(g), np.sin(g)], [-np.sin(g), np.cos(g)]])
                @ (points - [a, b]).T
            )
            return (np.hypot(X / aa, Y / bb) - 1) * np.sqrt(aa * bb)

        fit = least_squares(
            residual, [cx, cy, rx, ry, angle], loss="soft_l1", f_scale=1.0
        )
        if not fit.success:
            raise RuntimeError(fit.message)
        # Roll of an ellipse is periodic over pi. Keep both poses on one branch.
        if abs(fit.x[4]) > np.pi / 2:
            fit.x[4] = (fit.x[4] + np.pi / 2) % np.pi - np.pi / 2
        fits.append(fit.x)
    return xy[:, ::4], np.array(fits), int(xy.shape[1])


def data(shot):
    rgb = frame(shot)
    spread = 48 if shot["name"] == "portrait" else 38
    previous, ellipses, count = extract_edges(rgb, *shot["seed"], spread=spread)
    np.testing.assert_allclose(previous, shot["points"], atol=1e-5)
    np.testing.assert_allclose(ellipses, shot["ellipses"], atol=1e-4)
    assert count == shot["count"]
    cx, cy, rx, ry, angle = shot["seed"]
    theta = np.arange(0, 2 * np.pi, 0.008)
    radii = np.arange(0.68, 1.31, 0.002)
    rot = np.array([[np.cos(angle), -np.sin(angle)], [np.sin(angle), np.cos(angle)]])
    x, y = rot @ np.array([rx * np.cos(theta), ry * np.sin(theta)])
    xx = cx + x[:, None] * radii
    yy = cy + y[:, None] * radii
    red, green, blue = np.stack(
        [
            ndi.map_coordinates(
                rgb[:, :, i], [yy.ravel(), xx.ravel()], order=0
            ).reshape(yy.shape)
            for i in range(3)
        ]
    )
    # Retain shaded, blue-toned plastic. Reject grass and skin.
    candidate = (blue >= 125) & (blue - green >= -18) & (green - red >= -23)
    candidate = ndi.binary_closing(candidate, np.ones((1, 10)))
    candidate = ndi.binary_opening(candidate, np.ones((1, 7)))
    inner = candidate.argmax(1)
    outer = candidate.shape[1] - 1 - candidate[:, ::-1].argmax(1)
    valid = (
        (inner > 6)
        & (outer < len(radii) - 7)
        & (radii[outer] - radii[inner] > 0.035)
        & (radii[outer] - radii[inner] < 0.26)
    )
    # Move to the local blue-channel gradient peak on either side.
    dy = ndi.gaussian_filter1d(blue, sigma=1.8, order=1, axis=1)
    rr = np.arange(len(inner))
    markers = []
    for k, sign in [(inner, 1), (outer, -1)]:
        offset = np.arange(-5, 6)
        test = (k[:, None] + offset).clip(0, len(radii) - 1)
        grad = sign * dy[rr[:, None], test]
        best = test[rr, grad.argmax(1)]
        valid &= grad.max(1) >= 6
        markers.append(radii[best])
    # Reject isolated protrusions or breaks in a contiguous contour. No gap filling.
    for radius in markers:
        near = np.stack(
            [np.roll(np.where(valid, radius, np.nan), idx) for idx in range(-9, 10)]
        )
        enough = np.isfinite(near).sum(0) >= 7
        valid &= enough
        valid[enough] &= (
            np.abs(radius[enough] - np.nanmedian(near[:, enough], axis=0))
            * np.hypot(x[enough], y[enough])
            < 6
        )
    points = np.array([np.stack([cx + x * r, cy + y * r], 1) for r in markers])
    se = (x >= 0) & (y >= 0)
    old = np.array(shot["points"])
    delta = (old[1] - [cx, cy]) @ rot
    angles = np.arctan2(delta[:, 1] / ry, delta[:, 0] / rx) % (2 * np.pi)
    idx = np.rint(angles / 0.008).astype(int) % len(theta)
    assert (np.abs(((angles - idx * 0.008 + np.pi) % (2 * np.pi) - np.pi)) < 1e-7).all()
    return shot, points, valid, se, idx


if __name__ == "__main__":
    records = []
    measurements = json.loads((HERE / "measurements.json").read_text())
    with ThreadPoolExecutor(max_workers=4) as pool:
        results = list(pool.map(data, measurements))
    for shot, points, valid, se, idx in results:
        k = np.where(valid)[0][::4]
        np.testing.assert_allclose(points[:, k].round(2), shot["new"], atol=0.01)
        np.testing.assert_array_equal(se[k], shot["se"])
        t = shot["time"]
        old = np.asarray(shot["points"])
        xy = np.asarray(shot["seed"][:2])
        delta = np.linalg.norm(points[1, idx] - xy, axis=1) - np.linalg.norm(
            old[1] - xy, axis=1
        )
        region = valid[idx] & se[idx]
        print(
            t,
            "all",
            valid.sum(),
            "SE",
            sum(valid & se),
            "old SE",
            sum(se[idx]),
            "matched",
            sum(region),
            "outer shifts",
            np.percentile(delta[region], [0, 25, 50, 75, 100]).round(2),
        )
        for i, j in enumerate(idx):
            records.append(
                dict(
                    time_s=t,
                    old_ray=i,
                    ray_idx=j,
                    lower_right=int(se[j]),
                    accepted=int(valid[j]),
                    old_x=old[1, i, 0],
                    old_y=old[1, i, 1],
                    new_x=points[1, j, 0] if valid[j] else "",
                    new_y=points[1, j, 1] if valid[j] else "",
                    outward_px=delta[i] if valid[j] else "",
                )
            )
    expected = list(csv.DictReader((HERE / "outer-shifts.csv").open()))
    assert len(records) == len(expected)
    for row, reference in zip(records, expected):
        for name, value in row.items():
            if value == "":
                assert reference[name] == ""
            else:
                assert np.isclose(value, float(reference[name]), atol=1e-4)
    print(
        "Frame hashes, old and revised edge coordinates and median shift inputs agree."
    )
