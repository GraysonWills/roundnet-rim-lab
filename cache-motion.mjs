import {writeFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {encode} from './dist/replay-codec.js';
import {defaults,solve,styles} from './dist/movement.js';
import {spin} from './dist/studio-inputs.js';
// Run with --mixed to rebuild only crossed pairs. No flag refreshes all.
for(const mixed of process.argv.includes('--mixed')?[true]:[false,true])
for(const host of process.argv.includes('--premier')?['P']:['P','T'])for(const style in styles){
 const ballId=host==='P'?'T':'P';
 const r=solve({...defaults(style),host,...(mixed?{ballId}:{})});
 const buf=gzipSync(encode(r));
 writeFileSync('dist/replays/move-'+host+'-'+style+(mixed?'-'+ballId:'')+'.bin',buf);
 console.log(host,style,buf.length,Math.round(spin(r.handExit)?.total),r.handExit?.speed.toFixed(1),
    r.entry?.patch.map(x=>Math.round(1000*x)),r.stats.map(x=>Math.round(x.peak)),r.range?.toFixed(2));
}
