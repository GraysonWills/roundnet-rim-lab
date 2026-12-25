import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const esbuild=require('esbuild');
const result=await esbuild.build({entryPoints:['model-source.js'],nodePaths:[process.env.NODE_PATH].filter(Boolean),bundle:true,minify:true,write:false});
const license=fs.readFileSync(new URL('../LICENSE',new URL('file://'+require.resolve('three'))),'utf-8');
fs.writeFileSync('dist/model.js',result.outputFiles[0].text.replace(/[ \t]+$/gm,'')+'\n/*\n'+license+'\n*/\n');
// Export exactly the sampled outside contours used for 3D drawing to the contact solver.
// Preserve the Premier crown tangency when deriving the contact normals.
// Keep the existing TITAN samples unchanged for its cached simulations.
const converter=await esbuild.build({stdin:{contents:`import {profiles,contour} from './rail.js';export const surfaces=Object.fromEntries(['P','T'].map(k=>[k,contour(profiles[k].outer).map(v=>v.toArray().map(x=>k==='P'?Math.round(x*1e6)/1e9:Math.round(x*1e4)/1e7))]));`,resolveDir:process.cwd()},nodePaths:[process.env.NODE_PATH].filter(Boolean),platform:'node',bundle:true,write:false,format:'cjs'});
const output={exports:{}};
new Function('module','require',converter.outputFiles[0].text)(output,require);
fs.writeFileSync('dist/sections.js','// Generated from profiles.json and rail.js in meters.\nexport const surfaces='+JSON.stringify(output.exports.surfaces)+';\n');
// Serve the shot solver in one request. Change cache keys only when the
// corresponding worker or precomputed frame file changes.
const revision=bytes=>createHash('sha256').update(bytes).digest('hex').slice(0,16);
const worker=await esbuild.build({entryPoints:['soft-worker.js'],format:'esm',bundle:true,minify:true,write:false});
const engine=worker.outputFiles[0].contents;
fs.writeFileSync('dist/soft-worker.js',engine);
const revisions={};
for(const file of fs.readdirSync('dist/replays').sort()){
  if(/^[PT]-.*\.bin$/.test(file))revisions[file.slice(0,-4)]=revision(fs.readFileSync('dist/replays/'+file));
}
const define={STUDIO_WORKER_VERSION:JSON.stringify(revision(engine)),STUDIO_REVISIONS:JSON.stringify(revisions)};
const lab=await esbuild.build({entryPoints:['soft-app.js'],nodePaths:[process.env.NODE_PATH].filter(Boolean),define,bundle:true,minify:true,write:false});
fs.writeFileSync('dist/soft-lab.js',lab.outputFiles[0].text.replace(/[ \t]+$/gm,'')+'\n/*\n'+license+'\n*/\n');
const motion=await esbuild.build({entryPoints:['motion-app.js'],nodePaths:[process.env.NODE_PATH].filter(Boolean),bundle:true,minify:true,write:false});
fs.writeFileSync('dist/motion-lab.js',motion.outputFiles[0].text.replace(/[ \t]+$/gm,'')+'\n/*\n'+license+'\n*/\n');

// Keep the opening sequence independent of the full hand editor.
const demoWorker=await esbuild.build({entryPoints:['serve-worker.js'],format:'esm',bundle:true,minify:true,write:false});
fs.writeFileSync('dist/serve-worker.js',demoWorker.outputFiles[0].contents);
const clips=Object.fromEntries(fs.readdirSync('dist/serves').filter(f=>/^[PT]{2}\.bin$/.test(f)).map(f=>[f.slice(0,2),revision(fs.readFileSync('dist/serves/'+f))]));
const {solverVersion}=await import('./examples/cache-comparisons.mjs');
const demo=await esbuild.build({entryPoints:['serve-app.js'],nodePaths:[process.env.NODE_PATH].filter(Boolean),
 define:{COMPARISON_VERSION:JSON.stringify(solverVersion()),SERVE_FILES:JSON.stringify(clips),SERVE_WORKER:JSON.stringify(revision(demoWorker.outputFiles[0].contents))},
 bundle:true,minify:true,write:false});
fs.writeFileSync('dist/serve-lab.js',demo.outputFiles[0].text.replace(/[ \t]+$/gm,'')+'\n/*\n'+license+'\n*/\n');

// Only the small index is bundled. Rig and shot payloads use content-addressed URLs.
const swing=await esbuild.build({entryPoints:['serve-lab/source/viewer/player.js'],
 nodePaths:[process.env.NODE_PATH].filter(Boolean),loader:{'.html':'text'},
 bundle:true,minify:true,write:false,legalComments:'inline',target:'es2021'});
fs.writeFileSync('dist/swing-lab.js',swing.outputFiles[0].text.replace(/[ \t]+$/gm,'')+'\n/*\n'+license+'\n*/\n');
