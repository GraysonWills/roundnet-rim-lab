// Measure an actual edit through the first rendered frame and comparison.
// Run against a locally served dist/ with a Chromium executable.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright-core');
const [executablePath,url='http://localhost:8080/studio.html']=process.argv.slice(2);
const browser=await chromium.launch({executablePath,headless:true});
try{
 const page=await browser.newPage({viewport:{width:1440,height:1050},reducedMotion:'reduce'});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{
   const el=id=>document.getElementById(id);
   function start(label,at=performance.now()){
     const sample=window.timing={label};
     function poll(){
       if(sample!==window.timing)return;
       if(el('busy')?.hidden&&el('results')?.hidden===false&&el('phase')?.textContent){
         const verdict=el('verdict').textContent;
         if(!sample.paint){
           sample.paint=true;
           requestAnimationFrame(()=>sample.shot=Math.round(performance.now()-at));
         }
         if(verdict&&!verdict.includes('Comparing')){
           sample.verdict=verdict;
           requestAnimationFrame(()=>sample.pair=Math.round(performance.now()-at));
           return;
         }
       }
       requestAnimationFrame(poll);
     }
     requestAnimationFrame(poll);
   }
   start('open',0);
   document.addEventListener('change',e=>{if(e.target.id==='speed')start('speed')},true);
   document.addEventListener('click',e=>{
     const b=e.target.closest('button');
     if(b?.dataset.angle)start(b.dataset.angle==='22'?'angle':'repeat');
     if(b?.id==='goLow')start('low');
   },true);
 });
 async function measure(label){
   await page.waitForFunction(k=>window.timing?.label===k&&window.timing.pair!=null,label,{timeout:60000});
   const {shot,pair,verdict}=await page.evaluate(()=>window.timing);
   assert.match(verdict,/Original landing/);
   assert.deepEqual(errors,[]);
   console.log(label,shot,pair);
 }
 console.log('Chrome',browser.version(),'· shot and full comparison in ms');
 const editor=new URL(url);if(!editor.searchParams.has('shot'))editor.searchParams.set('shot','cut');
 await page.goto(editor.href);
 await measure('open');
 await page.locator('#speed').press('ArrowLeft');
 await measure('speed');
 await page.click('[data-angle="22"]');
 await measure('angle');
 await page.click('[data-angle="17"]');
 await measure('repeat');
 await page.click('#goLow');
 await measure('low');
 // Both viewers share the hardware loader. The movement page initializes
 // it independently of the studio's early request.
 await page.click('#moveTab');
 await page.waitForFunction(()=>{
   const busy=document.querySelector('#busy');
   if(busy?.textContent.includes('needs WebGL'))throw Error(busy.textContent);
   return busy?.hidden&&document.querySelector('#report')?.textContent&&document.querySelector('#court canvas');
 },null,{timeout:60000});
 assert.deepEqual(errors,[]);
 console.log('Movement lab opened with a rendered court and shot report.');
}finally{await browser.close()}
