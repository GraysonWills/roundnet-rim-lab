// Export the cached, deterministic reference cases for spreadsheet analysis.
import {readFileSync,writeFileSync} from 'node:fs';
import {rank} from '../dist/compare.js';
const {sets}=JSON.parse(readFileSync('dist/comparisons.json','utf8'));
const data=[['set','ball','hand','serve','trial','stance','reason_excluded','balanced_rank','turn_rank',
 'aim_across_cm','pace_factor','sweep_delta_m_s','brush_delta_m_s','turn_delta_rad_s','curl_delta_rad_s',
 'palm_pitch_deg','palm_yaw_deg','forward_lean_deg','elbow_flexion_deg','peak_wrist_bend_deg','peak_trunk_separation_deg',
 'speed_m_s','side_rpm','twist_rpm','total_rpm','horizontal_turn_deg','exit_elevation_deg','exit_speed_m_s',
 'peak_underside_m','landing_radius_m','landing_y_m','max_range_ratio','max_moment_ratio','implied_traction']];
for(const rows of Object.values(sets)){
 const winners=rank(rows),angles=rank(rows,'turn');
 for(const row of rows){
   const {c,result:r}=row,d=r.exit||{};
   data.push([c.set,c.ballId,c.hand,c.serve,c.trial,c.stance,r.reasons.join(' / '),
    winners.indexOf(row)+1||'',angles.indexOf(row)+1||'',c.across,c.push,c.sweep,c.rise,c.snap,c.flex,
    r.pitch,r.yaw,r.lean,r.elbow,r.bend,r.rotation,r.speed,r.side,r.twist,r.spin,d.turn,d.pitch,d.speed,d.peak,
    d.range,d.lateral,r.rangeRatio,r.load,r.traction]);
 }
}
const format=x=>typeof x==='number'?String(+x.toFixed(5)):'"'+String(x??'').replaceAll('"','""')+'"';
writeFileSync('dist/serve-comparisons.csv',data.map(row=>row.map(format).join(',')).join('\n')+'\n');
