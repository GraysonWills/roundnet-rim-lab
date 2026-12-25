// Verify the published measurements against the model, CAD results and replay set.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { mounts } from '../../dist/mounts.js';

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
const json = name => JSON.parse(read(name + '.json'));
const [head, ...lines] = read('Ranking.csv').trim().split(/\r?\n/);
const names = head.split(',');
const pairs = new Set();
const rows = lines.map((line, k) => {
  const values = line.split(',');
  assert.equal(values.length, names.length);
  const r = Object.fromEntries(names.map((key, n) => [key, Number(values[n])]));
  assert.equal(r.rank, k + 1);
  const mean = ['bare','raised','lacing','underside','low','joint']
    .reduce((sum, name) => sum + r[name + '_loss'], 0) / 6;
  assert(Math.abs(mean - r.mean_loss) < 1e-10);
  pairs.add(r.inside_deg + '-' + r.outside_deg);
  return r;
});
assert.equal(pairs.size, 1200);
assert(rows.every((r, i) => !i || r.mean_loss >= rows[i - 1].mean_loss));
const viable = rows.filter(r => r.minimum_wall_mm > 0);
assert.equal(viable.length, 594);
const best = viable[0];
assert.deepEqual([best.inside_deg, best.outside_deg, best.rank], [7,31,15]);
const {outer} = json('../../profiles').P;
assert(Math.abs(outer[3][2] - best.crown_from_inner_mm) < 1e-7);
for (const [start, end, angle] of [[1,2,best.inside_deg],[5,4,-best.outside_deg]]) {
  const [x, z] = outer[start].slice(-2);
  const [u, v] = outer[end].slice(-2);
  assert(Math.abs(Math.atan((u - x) / (v - z)) * 180 / Math.PI - angle) < 1e-6);
}
const {delta} = json('mass');
assert(Math.abs(delta.mass_g - mounts.P.clampMass * 1000) < 1e-6);
const assembled = json('assembly-checks');
assert.equal(assembled.length, 10);
for (const lock of ['Pin', 'M4']) for (const angle of [12,17,22,27,32]) {
  const a = assembled.find(r => r.lock === lock && r.lip_degrees === angle);
  assert.deepEqual(a.positive_volume_clashes, []);
  assert.equal(a.lock_withdrawal_clashes_against_new_mount, 0);
  assert(Object.values(a.occupied_mm3).every(v => v < 0.0001));
}
const bearings = Object.values(json('bearing-checks'));
assert.equal(bearings.length, 6);
assert(bearings.every(b => b.points === 35 && b.max_error_mm < .001));
for (const row of json('cord-shift')) {
  const d = Math.min(row.CarrierP, row.PremierPads, row.PremierFrame);
  assert.equal(d > 0, Math.abs(row.offset_mm) <= 7);
}
for (const [tag, dir, count, frames] of [['bed','replays',24,7122],['serve','serves',2,635]]) {
  const data = json('replay-' + tag + '-clearance');
  assert.equal(new Set(data.map(r => r.file)).size, count);
  assert.equal(data.reduce((a, r) => a + r.steps, 0), frames);
  for (const row of data) {
    assert(row.vertical_gap_mm > 0);
    assert(existsSync(new URL('../../dist/' + dir + '/' + row.file, import.meta.url)));
  }
}
console.log('P07 checks passed for all 1,200 scores, 10 assemblies, 210 bearing samples and 26 replays.');
function table(name) {
  const [heading, ...lines] = read('../../dist/' + name + '.csv').trim().split(/\r?\n/);
  const fields = heading.split(',');
  return lines.map(line => {
    const values = line.split(',');
    return Object.fromEntries(fields.map((key, i) => [key,values[i]]));
  });
}
const stops = table('premier-stops'), prior = table('hand');
assert.equal(stops.length, 270);
const winners = [];
for (const dt of [25,12.5]) {
  const best = new Map();
  for (const group of new Set(stops.map(row => row.group))) {
    const cases = stops.filter(row => row.group === group && Number(row.dt_us) === dt);
    assert.deepEqual(cases.map(row => Number(row.angle)), [12,17,22,27,32]);
    for (const row of cases) {
      if (dt === 25 && Number(row.angle) <= 17) {
        const earlier = prior.find(a => a.group === group && a.angle === row.angle);
        for (const key of ['status','apex_m','range_m','compound','speed','brush']) {
          assert.equal(row[key], earlier[key],key);
        }
      }
      if (row.status === 'in') assert(row.range_m > 1 && row.range_m <= 8.5 && row.lip_N > 0);
      else assert(row.status === 'miss' && Number(row.lip_N) === 0);
    }
    const eligible = cases.filter(row => row.status === 'in');
    best.set(group, eligible.sort((a,b) => b.apex_m - a.apex_m)[0]?.angle);
  }
  assert.equal(best.size,27);
  assert.equal([...best.values()].filter(a => a === '32').length,21);
  assert.deepEqual([...best].filter(([,a]) => !a).map(([g]) => g),['36']);
  winners.push(best);
}
assert.deepEqual([...winners[0]].filter(([g,a]) => winners[1].get(g) !== a),[['0','17']]);
assert.equal(winners[1].get('0'),'22');
console.log('Verified 270 five-stop cases and agreement with the 0–17 degree study.');
