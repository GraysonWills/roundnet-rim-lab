// IRF July 2026, 1.2.2–5 and 5.5.1.5–6. All inputs are horizontal feet
// from the fixed court center to the first ground touch of an untouched rally shot.
export const FOOT_M = .3048;
export const OUTER_FT = 8.5 / FOOT_M;
export const INNER_FT = 1 / FOOT_M;

export function radiusLabel(radius) {
  return radius === OUTER_FT ? '8.5 m · ' + radius.toFixed(2) + ' ft' : radius + ' ft';
}

export function landingCall(range, radius = OUTER_FT) {
  if (range <= INNER_FT) return { out:true, status:'Too short', margin:'No-hit zone' };
  if (range === radius) return { out:false, status:'Line · in', margin:'On the line' };
  const out = range > radius, gap = Math.abs(range - radius);
  const delta = gap < .005 ? '<0.01' : gap.toFixed(2);
  return { out, status:out ? 'Outside' : 'In bounds', margin:delta + (out ? ' ft out' : ' ft in') };
}
