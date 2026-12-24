// Preload only the opening cut, with one small compressed file per pairing.
import {writeFileSync, mkdirSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {serveInput} from './dist/serve.js';
import {simulate} from './dist/soft-physics.js';
import {encode} from './dist/replay-codec.js';
import assert from 'node:assert/strict';
mkdirSync('dist/serves',{recursive:true});
for(const host of ['P','T'])for(const ball of ['P','T']){
 const r=simulate(serveInput('cut',host,ball,'R',17));
 assert.ok(r.handExit&&r.entry&&r.stats[2].peak>0&&r.stats[3].peak>0);
 const bytes=gzipSync(encode(r),{level:8});
 writeFileSync('dist/serves/'+host+ball+'.bin',bytes);
 console.log(host+ball,bytes.length,r.handExit.speed,r.stats.map(a=>Math.round(a.peak)),r.flight?.time);
}
