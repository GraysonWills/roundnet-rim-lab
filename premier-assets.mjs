// From the source ZIP, run the P05 generator first. Supply its viewer.json.
import fs from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
const read=name=>JSON.parse(fs.readFileSync(name));
const parts=read(process.argv[2]||'../../Review/premier-mount-p05/viewer.json');
// Both mounts clock the identical root nuts 30° in the local dial frame.
const t03=JSON.parse(gunzipSync(fs.readFileSync('dist/titan.bin')));
for(const j of [0,1])parts['PremierRootNut'+j]=t03['TitanRootNut'+j];
fs.writeFileSync('dist/premier.bin',gzipSync(JSON.stringify(parts),{level:9}));
