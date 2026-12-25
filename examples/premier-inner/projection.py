"""Ring silhouette fit, adapted to use a known paired edge set and dimensions."""

import numpy as np
from scipy.optimize import least_squares

WIDTH = 46
DEPTH = 54
BASE_RADIUS = 5
RADIUS = 457.2
PRINCIPAL = (540, 960)


def section(degrees, width=WIDTH, height=DEPTH):
    # Coordinates increase from the mesh outward. Inclinations are measured
    # toward the upper crown from vertical on each side of the lower rail.
    ai, ao = np.radians(degrees)
    b = BASE_RADIUS
    t = np.tan(ai) + np.tan(ao)
    crown_r = b + (width - 2 * b - (height - 2 * b) * t) / (
        1 / np.cos(ai) + 1 / np.cos(ao) - t
    )
    h = height - crown_r
    center = (crown_r - b) / np.cos(ai) + np.tan(ai) * (h - b) + b
    assert np.isclose(
        width - center, (crown_r - b) / np.cos(ao) + np.tan(ao) * (h - b) + b
    )
    assert b < center < width - b and 0 < crown_r < height - b

    def side(a, direction, x):
        bn = np.linspace(-np.pi / 2, a, 10)
        ba = np.linspace(a, np.pi * 0.5, 7)
        lower = np.array([x + direction * b * np.cos(bn), b + b * np.sin(bn)]).T
        upper = np.array(
            [center + direction * crown_r * np.cos(ba), h + crown_r * np.sin(ba)]
        ).T
        tangent = upper[0] - lower[-1]
        assert tangent[1] > 0 and np.isclose(
            tangent[0] / tangent[1], -direction * np.tan(a)
        )
        return np.concatenate([lower, upper])

    profile = np.concatenate([side(ai, -1, b), side(ao, 1, width - b)[::-1]])
    profile[:, 0] += RADIUS
    return profile, crown_r, center - width / 2


def fit_pose(points, ellipses, focal, sign, angle, width=WIDTH, height=DEPTH, bow=None):
    a, b, rx, ry, roll = ellipses.mean(axis=0)
    u0, v0 = PRINCIPAL
    alpha = np.arcsin(ry / rx) - np.arctan2(b - v0, focal)
    z = focal * (RADIUS + width * 0.5) / rx
    profile, crown_r, offset = section(angle, width, height)
    if bow is not None:
        # Add radial samples along the inside flank, with tangency at both ends.
        u = np.linspace(0, 1, 25)[1:-1, None]
        interior = profile[9] + u * (profile[10] - profile[9])
        interior[:, 0] += bow * np.sin(np.pi * u[:, 0]) ** 2
        profile = np.vstack((profile, interior))
    dx, dy = points[:, :, 0] - u0, points[:, :, 1] - v0
    dz = profile[:, 1] * sign
    r = profile[:, 0]

    def residual(pose, active=False):
        # For each sampled profile circle, substitute the image ray into
        # its plane and circle equation. Divide the signed conic residual
        # by its image gradient for a first-order pixel distance.
        a, b, z, alpha, roll = pose
        c, s = np.cos(roll), np.sin(roll)
        co, si = np.cos(alpha), np.sin(alpha)
        cx = (c * (a - u0) + s * (b - v0)) / focal * z
        cy = (-s * (a - u0) + c * (b - v0)) / focal * z
        px = ((c * dx + s * dy) / focal).reshape(-1, 1)
        py = ((-s * dx + c * dy) / focal).reshape(-1, 1)
        N = cy * co + z * si - dz
        D = si + co * py
        X = N * px - cx * D
        Y = N * (-co + si * py) - (cy * si - z * co) * D
        grad = 2 * np.hypot(
            X * N, Y * (N * si - (cy * si - z * co) * co) - X * cx * co - r * r * co * D
        )
        delta = ((X * X + Y * Y - r * r * D * D) * focal / grad).reshape(
            2, len(dx[0]), -1
        )
        # The inside uses the most restrictive circle and outside the widest.
        if active:
            return delta[0].argmax(-1), delta[1].argmin(-1)
        return np.concatenate([delta[0].max(-1), delta[1].min(-1)])

    fit = least_squares(
        residual,
        [a, b, z, alpha, roll],
        loss="soft_l1",
        f_scale=1.5,
        bounds=([100, 400, 600, 0, -0.35], [1200, 1850, 4000, 1.3, 0.35]),
        max_nfev=60,
    )
    if not fit.success or not np.isfinite(fit.fun).all():
        raise RuntimeError(fit.message)
    err = abs(fit.fun)
    inside, _ = residual(fit.x, True)
    inner_cost, outer_cost = np.mean(
        2.25 * (np.sqrt(1 + (err.reshape(2, -1) / 1.5) ** 2) - 1), axis=1
    )
    return dict(
        inner_cost=inner_cost,
        outer_cost=outer_cost,
        inner_low=int(np.sum(inside < 10)),
        inner_top=int(np.sum((inside >= 10) & (inside < 17))),
        inner_other=int(np.sum(inside >= 17)),
        inner_deg=angle[0],
        outer_deg=angle[1],
        crown_offset_mm=offset,
        focal_px=focal,
        width_mm=width,
        depth_mm=height,
        crown_radius_mm=crown_r,
        n_edges=len(err),
        median_px=np.median(err),
        p75_px=np.percentile(err, 75),
        p85_px=np.percentile(err, 85),
        mean_robust_cost=fit.cost / len(err),
        origin_u_px=fit.x[0],
        origin_v_px=fit.x[1],
        origin_depth_mm=fit.x[2],
        pitch_rad=fit.x[3],
        roll_rad=fit.x[4],
    )
