// A hypothetical 110 mm rubber ball on three weaves of the same radius.
import assert from 'node:assert/strict';
import {options,compounds,matchingWall,properties} from '../dist/soft-physics.js';
import {recipe,dropCheck} from '../dist/studio-inputs.js';
import {netSpec} from '../dist/net-specs.js';

const base={
  ...recipe('flat',options('P')),
  compound:'rubber',...compounds.rubber,diameter:110,
  netMaterial:'nylon',netRadius:457.2,cordDiameter:2.5,tension:2.3
};
base.wall=matchingWall(base);
const grams=properties(base).mass*1000;
assert(Math.abs(grams-85)<.4,'Review shell density and wall thickness.');
console.log(`Ball mass ${grams.toFixed(2)} g with a ${base.wall.toFixed(2)} mm wall`);

const rows=[];
for(const netCount of [27,31,35]){
  const q={...base,netCount};
  const mesh=netSpec(q);
  const {height,sag,force}=dropCheck(q);
  assert([height,sag,force].every(x=>Number.isFinite(x)&&x>0));
  rows.push({
    cords_each_way:netCount,
    pitch_mm:(1000*mesh.pitch).toFixed(2),
    rebound_cm:(100*height).toFixed(1),
    sag_mm:sag.toFixed(1),
    peak_net_N:force.toFixed(1)
  });
}
console.table(rows);
