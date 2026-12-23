// Reuse the inspection mesh, material and ink. Browser CanvasTexture and
// image encoders are also used for the embedded texture in binary glTF.
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright-core');
const [folder,executablePath]=process.argv.slice(2);
if(!folder)throw new Error('Provide the output directory, then optionally the browser executable.');
fs.mkdirSync(folder,{recursive:true});
const bundle=await require('esbuild').build({
  stdin:{resolveDir:process.cwd(),contents:`
    import * as T from 'three';
    import {STLExporter} from 'three/addons/exporters/STLExporter.js';
    import {makeBall,saveBall} from './ball-source.js';
    import {balls} from './dist/ball-specs.js';
    window.generate=async host=>{
      const shape=makeBall(host,false,true);
      const d=balls[host].diameter;
      const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
      renderer.setSize(1000,1000);
      const scene=new T.Scene(),camera=new T.OrthographicCamera(-68,68,68,-68,.01,2500);
      camera.up.set(0,0,1);camera.position.set(0,-1250,44);camera.lookAt(0,0,0);
      const key=new T.DirectionalLight(0xfff8e9,2.04),side=new T.DirectionalLight(0xcde6ff,1.68);
      key.position.set(-285,-290,396);side.position.set(290,45,88);
      shape.scale.setScalar(d/2);
      scene.add(shape,key,side,new T.HemisphereLight(0xffffff,0xc3d6ec,1.86));
      renderer.render(scene,camera);
      window.files={png:await new Promise(ok=>renderer.domElement.toBlob(ok))};
      shape.updateMatrixWorld(true);
      window.files.stl=new Blob([new STLExporter().parse(shape,{binary:true})]);
      const glb=await saveBall(host);
      window.files.glb=new Blob([glb]);
      renderer.dispose();
      return {pips:shape.geometry.userData.pips,diameter:d,triangles:shape.geometry.index.count/3};
    };
    window.save=ext=>{
      const a=document.createElement('a');a.download='ball.'+ext;
      a.href=URL.createObjectURL(window.files[ext]);a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),2000);
    };
  `},bundle:true,nodePaths:[process.env.NODE_PATH].filter(Boolean),write:false
});
const browser=await chromium.launch({headless:true,executablePath,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
try{
 for(const [host,name] of [['P','Premier_Big_Ball'],['T','TITAN_Atlas']]){
   const page=await browser.newPage();
   await page.addScriptTag({content:bundle.outputFiles[0].text});
   console.log(host,await page.evaluate(h=>window.generate(h),host));
   for(const ext of ['png','glb','stl']){
     const pending=page.waitForEvent('download');
     await page.evaluate(ext=>window.save(ext),ext);
     await (await pending).saveAs(path.join(folder,name+'.'+ext));
   }
   await page.close();
 }
}finally{await browser.close()}
