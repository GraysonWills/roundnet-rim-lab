// Compare the five physical settings separately from the 0–17° design sweep.
// Run from the repository root. Pass --write to replace the saved table.
import {Worker, isMainThread, workerData, parentPort} from 'node:worker_threads';
import {writeFileSync,readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {calculate} from '../../angle-runs.mjs';
const stops=[12,17,22,27,32];
const groups=Array.from({length:54},(_,i)=>i).filter(i=>i%6<3);
const cols=['group','compound','speed','brush','angle','dt_us','status','apex_m','range_m','lip_N','rim_N','entry_rpm','exit_rpm','dent_mm','pressure_kPa'];
if(!isMainThread){
  const cases=[];
  for(const g of workerData)for(const a of stops)for(const fine of [false,true]){
    const r=calculate(g,a,fine);
    assert(r.host==='P' && r.angle===a && r.dt_us===(fine?12.5:25));
    cases.push(cols.map(k=>typeof r[k]==='number'?Number(r[k].toPrecision(10)):r[k]??'').join(','));
  }
  parentPort.postMessage(cases);
}else{
  const n=4;
  const entries=await Promise.all(Array.from({length:n},(_,k)=>new Promise((resolve,reject)=>{
    const worker=new Worker(new URL(import.meta.url),{workerData:groups.filter((_,i)=>i%n===k)});
    worker.once('message',resolve);
    worker.once('error',reject);
    worker.once('exit',code=>{if(code)reject(new Error('Worker exited with '+code))});
  })));
  const rows=entries.flat().sort((a,b)=>parseInt(a)-parseInt(b));
  assert.equal(rows.length,270);
  const csv=[cols.join(','),...rows].join('\n')+'\n';
  const path=new URL('../../dist/premier-stops.csv',import.meta.url);
  if(process.argv.includes('--write'))writeFileSync(path,csv);
  else assert.equal(csv,readFileSync(path,'utf8'));
  console.log('Checked 27 Premier strokes across all five stops at two timesteps.');
}
