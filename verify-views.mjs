import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=page=>readFileSync('dist/'+page+'.html','utf8');
for(const page of ['index','studio','motion','downloads']){
 const source=html(page);
 const nav=source.match(/<nav aria-label="Explore">([\s\S]*?)<\/nav>/)[1];
 assert.deepEqual([...nav.matchAll(/>([^<]+)<\/a>/g)].map(m=>m[1]),['3D model','Roll simulation','Shot studio'],page);
 assert.doesNotMatch(source,/data-panel="build"|id="build"|href="[^"]*angles\.html|Build a set/i);
 assert.match(source,/href="[^"]*downloads.html/);
}
assert.match(html('index'),/id="rollSummary"/);
assert.match(html('studio'),/<details id="incomingPanel"/);
assert.match(html('motion'),/data-mode="ligament"/);
assert.match(html('angles'),/#flight/);
console.log('Three primary destinations, CAD access, legacy angle redirect and nested settings verified.');
