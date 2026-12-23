import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const esbuild=require('esbuild');
const result=await esbuild.build({entryPoints:['model-source.js'],nodePaths:[process.env.NODE_PATH].filter(Boolean),bundle:true,minify:true,write:false});
const license=fs.readFileSync(new URL('../LICENSE',new URL('file://'+require.resolve('three'))),'utf-8');
fs.writeFileSync('dist/model.js',result.outputFiles[0].text.replace(/[ \t]+$/gm,'')+'\n/*\n'+license+'\n*/\n');
// Export exactly the sampled outside contours used for 3D drawing to the contact solver.
const converter=await esbuild.build({stdin:{contents:`import {profiles,contour} from './rail.js';export const surfaces=Object.fromEntries(['P','T'].map(k=>[k,contour(profiles[k].outer).map(v=>v.toArray().map(x=>Math.round(x*1e4)/1e7))]));`,resolveDir:process.cwd()},nodePaths:[process.env.NODE_PATH].filter(Boolean),platform:'node',bundle:true,write:false,format:'cjs'});
const output={exports:{}};
new Function('module','require',converter.outputFiles[0].text)(output,require);
fs.writeFileSync('dist/sections.js','// Generated from profiles.json and rail.js in meters.\nexport const surfaces='+JSON.stringify(output.exports.surfaces)+';\n');
const lab=await esbuild.build({entryPoints:['soft-app.js'],nodePaths:[process.env.NODE_PATH].filter(Boolean),bundle:true,minify:true,write:false});
fs.writeFileSync('dist/soft-lab.js',lab.outputFiles[0].text.replace(/[ \t]+$/gm,'')+'\n/*\n'+license+'\n*/\n');
const motion=await esbuild.build({entryPoints:['motion-app.js'],nodePaths:[process.env.NODE_PATH].filter(Boolean),bundle:true,minify:true,write:false});
fs.writeFileSync('dist/motion-lab.js',motion.outputFiles[0].text.replace(/[ \t]+$/gm,'')+'\n/*\n'+license+'\n*/\n');
