"""Estimate whether asymmetric Premier Spike sections fit two uncalibrated views.

Run from the project root:
  python3 -B examples/premier-offset/fit.py --check
Use --save instead to regenerate the CSV and provenance file.
Two public stills are decoded in a pipe. No frame or video is written to disk.
"""
import argparse
import csv
import hashlib
import io
import json
from pathlib import Path
import platform
import subprocess

import numpy as np
import PIL
from PIL import Image
import scipy
from scipy import ndimage as ndi
from scipy.optimize import least_squares

VIDEO = 'https://www.premierspike.com/cdn/shop/videos/c/vp/0c0b4bd6685847be809723fe87f1d72c/0c0b4bd6685847be809723fe87f1d72c.HD-1080p-7.2Mbps-31711345.mp4?v=0'
OUTPUT = Path(__file__).resolve().parent
RADIUS = 457.2  # distance to the innermost point of the lower rail, in mm
WIDTH = 46.0
DEPTH = 54.0
BASE_RADIUS = 5.0
FOCAL_PX = [1100, 1400, 1700]
ANGLES = [(a, 32-a) for a in [4, 8, 12, 16, 20, 24, 28]]
# Time in seconds, height sign, approximate search ellipse (center, radii, roll).
SHOTS = [(7.85, -1, (1164, 871, 340, 220, .211)),
         (8.85, 1, (839, 772, 313, 178, 0.))]
PRINCIPAL = (960.0, 540.0)


def frame(seconds):
    data = subprocess.check_output([
        'ffmpeg', '-nostdin', '-loglevel', 'error', '-ss', str(seconds),
        '-i', VIDEO, '-an', '-frames:v', '1', '-vcodec', 'png',
        '-f', 'image2pipe', '-'
    ], timeout=100)
    pixels = np.array(Image.open(io.BytesIO(data)).convert('RGB'))
    if pixels.shape != (1080, 1920, 3):
        raise RuntimeError(f'Unexpected resolution {pixels.shape}')
    return pixels.astype(float), hashlib.sha256(pixels.tobytes()).hexdigest()


def extract_edges(img, cx, cy, rx, ry, angle, level=155, spread=38):
    # Probe 786 rays. Reject clipped, very narrow or very broad white spans.
    theta = np.arange(0, np.pi*2, .008)
    rot = np.array([[np.cos(angle), -np.sin(angle)],
                    [np.sin(angle), np.cos(angle)]])
    x, y = rot @ np.array([rx*np.cos(theta), ry*np.sin(theta)])
    radii = np.arange(.72, 1.26, .002)
    xx = cx + x[:, None]*radii
    yy = cy + y[:, None]*radii
    white = (img.min(-1) > level) & (img.max(-1)-img.min(-1) < spread)
    mask = ndi.map_coordinates(white, [yy.ravel(), xx.ravel()], order=0).reshape(xx.shape)
    mask = ndi.binary_closing(mask, np.ones((1, 6)))
    mask = ndi.binary_opening(mask, np.ones((1, 6)))
    inner = mask.argmax(1)
    outer = mask.shape[1] - 1 - mask[:, ::-1].argmax(1)
    width = radii[outer] - radii[inner]
    ok = (inner > 1) & (outer < len(radii)-2) & (width > .04) & (width < .25)
    xy = np.array([[[xx[i,j[i]], yy[i,j[i]]] for i in np.where(ok)[0]]
                   for j in [inner, outer]])
    if xy.shape[1] < 250:
        raise RuntimeError('Too few candidate points. Check video source or framing.')

    # Ellipse fits only initialize the pose. The physical fit uses the raw edges.
    fits = []
    for points in xy:
        def residual(p):
            a, b, aa, bb, g = p
            if aa <= 0 or bb <= 0:
                return np.full(len(points), 1e6)
            X, Y = np.array([[np.cos(g), np.sin(g)],
                             [-np.sin(g), np.cos(g)]]) @ (points-[a,b]).T
            return (np.hypot(X/aa, Y/bb)-1)*np.sqrt(aa*bb)
        fit = least_squares(residual, [cx,cy,rx,ry,angle], loss='soft_l1', f_scale=1.0)
        if not fit.success:
            raise RuntimeError(fit.message)
        fits.append(fit.x)
    return xy[:, ::4], np.array(fits), int(xy.shape[1])


def section(degrees, width=WIDTH, height=DEPTH):
    # Coordinates increase from the mesh outward. Inclinations are measured
    # toward the upper crown from vertical on each side of the lower rail.
    ai, ao = np.radians(degrees)
    b = BASE_RADIUS
    t = np.tan(ai) + np.tan(ao)
    crown_r = b+(width-2*b-(height-2*b)*t)/(1/np.cos(ai)+1/np.cos(ao)-t)
    h = height - crown_r
    center = (crown_r-b)/np.cos(ai)+np.tan(ai)*(h-b)+b
    assert np.isclose(width-center, (crown_r-b)/np.cos(ao)+np.tan(ao)*(h-b)+b)
    assert b < center < width-b and b < crown_r < height-b

    def side(a, direction, x):
        bn = np.linspace(-np.pi/2, a, 10)
        ba = np.linspace(a, np.pi*.5, 7)
        lower = np.array([x+direction*b*np.cos(bn), b+b*np.sin(bn)]).T
        upper = np.array([center+direction*crown_r*np.cos(ba), h+crown_r*np.sin(ba)]).T
        tangent = upper[0] - lower[-1]
        assert tangent[1] > 0 and np.isclose(tangent[0]/tangent[1], -direction*np.tan(a))
        return np.concatenate([lower, upper])
    profile = np.concatenate([side(ai, -1, b), side(ao, 1, width-b)[::-1]])
    profile[:,0] += RADIUS
    return profile, crown_r, center-width/2


def fit_pose(points, ellipses, focal, sign, angle, width=WIDTH, height=DEPTH):
    a, b, rx, ry, roll = ellipses.mean(axis=0)
    u0, v0 = PRINCIPAL
    alpha = np.arcsin(ry/rx)-np.arctan2(b-v0, focal)
    z = focal*(RADIUS+width*.5)/rx
    profile, crown_r, offset = section(angle, width, height)
    dx, dy = points[:,:,0]-u0, points[:,:,1]-v0
    dz = profile[:,1]*sign
    r = profile[:,0]

    def residual(pose):
        # For each sampled profile circle, substitute the image ray into
        # its plane and circle equation. Divide the signed conic residual
        # by its image gradient for a first-order pixel distance.
        a, b, z, alpha, roll = pose
        c, s = np.cos(roll), np.sin(roll)
        co, si = np.cos(alpha), np.sin(alpha)
        cx = (c*(a-u0)+s*(b-v0))/focal*z
        cy = (-s*(a-u0)+c*(b-v0))/focal*z
        px = ((c*dx+s*dy)/focal).reshape(-1, 1)
        py = ((-s*dx+c*dy)/focal).reshape(-1, 1)
        N = cy*co+z*si-dz
        D = si+co*py
        X = N*px-cx*D
        Y = N*(-co+si*py)-(cy*si-z*co)*D
        grad = 2*np.hypot(X*N, Y*(N*si-(cy*si-z*co)*co)-X*cx*co-r*r*co*D)
        delta = ((X*X+Y*Y-r*r*D*D)*focal/grad).reshape(2, len(dx[0]), -1)
        # The inside uses the most restrictive circle and outside the widest.
        return np.concatenate([delta[0].max(-1), delta[1].min(-1)])

    fit = least_squares(residual, [a,b,z,alpha,roll], loss='soft_l1', f_scale=1.5,
                        bounds=([300,300,800,0,-.35],[1600,1200,4000,1.3,.35]),
                        max_nfev=60)
    if not fit.success or not np.isfinite(fit.fun).all():
        raise RuntimeError(fit.message)
    err = abs(fit.fun)
    return dict(inner_deg=angle[0], outer_deg=angle[1], crown_offset_mm=offset,
                focal_px=focal, width_mm=width,
                depth_mm=height, crown_radius_mm=crown_r, n_edges=len(err),
                median_px=np.median(err), p75_px=np.percentile(err, 75),
                p85_px=np.percentile(err, 85), mean_robust_cost=fit.cost/len(err),
                origin_u_px=fit.x[0], origin_v_px=fit.x[1], origin_depth_mm=fit.x[2],
                pitch_rad=fit.x[3], roll_rad=fit.x[4])


def run():
    meta = dict(source=VIDEO, python=platform.python_version(), numpy=np.__version__,
                pillow=PIL.__version__, scipy=scipy.__version__,
                ffmpeg=subprocess.check_output(['ffmpeg','-version'],text=True).splitlines()[0],
                principal_point_px=PRINCIPAL, inside_radius_mm=RADIUS,
                lower_corner_radius_mm=BASE_RADIUS, shots=[])
    rows = []
    for time, sign, seed in SHOTS:
        rgb, checksum = frame(time)
        points, ellipses, count = extract_edges(rgb, *seed)
        meta['shots'].append(dict(time=time, sign=sign, seed=seed, rgb_sha256=checksum,
                                  accepted_rays=count, ellipse_initialization=ellipses.tolist()))
        for focal in FOCAL_PX:
            for angle in ANGLES:
                fit = fit_pose(points, ellipses, focal, sign, angle)
                rows.append(dict(frame_s=time, **fit))
                print(time, focal, angle, 'median %.3f px, mean cost %.4f' %
                      (fit['median_px'], fit['mean_robust_cost']))
    return meta, rows


if __name__ == '__main__':
    parse = argparse.ArgumentParser(description=__doc__)
    action = parse.add_mutually_exclusive_group(required=True)
    action.add_argument('--save', action='store_true')
    action.add_argument('--check', action='store_true')
    args = parse.parse_args()
    provenance, records = run()
    path = OUTPUT/'results.csv'
    info = OUTPUT/'source.json'
    if args.save:
        with path.open('w', newline='') as stream:
            writer = csv.DictWriter(stream, fieldnames=records[0], lineterminator='\n')
            writer.writeheader()
            writer.writerows(records)
        info.write_text(json.dumps(provenance, indent=2)+'\n')
    else:
        ref = json.loads(info.read_text())
        if [s['rgb_sha256'] for s in ref['shots']] != [s['rgb_sha256'] for s in provenance['shots']]:
            raise RuntimeError('Frame hash mismatch. Check source revision or decoder version.')
        with path.open() as stream:
            expected = list(csv.DictReader(stream))
        if len(expected) != len(records):
            raise RuntimeError('Result row count changed')
        for i, (old, new) in enumerate(zip(expected, records)):
            for field, value in new.items():
                if not np.isclose(float(old[field]), value, atol=1e-4, rtol=1e-4):
                    raise RuntimeError(f'Row {i+1}, {field}: {old[field]} vs {value}')
        print('Both source frame hashes and all fit rows match.')
