// Individual downloads come from the same checked archives as the collection
// buttons. Range requests avoid downloading an entire archive for a small part.
const $=id=>document.getElementById(id);
const sizes=n=>n>=1e6?(n/1e6).toFixed(1)+' MB':Math.max(1,Math.round(n/1e3))+' KB';
const names={assembly:'Assembly',print:'Print model',part:'Part',pattern:'Pattern',reference:'Reference',source:'Source'};
const rank=['STEP','3MF','STL','DXF','GLB'];
const initial=new URLSearchParams(location.search);
let catalog,pack='',query='',format='',archived=initial.get('view')==='archive';
const folder=new Map();
function el(tag,text,css){
 const e=document.createElement(tag);
 if(text)e.textContent=text;
 if(css)e.className=css;
 return e;
}
function address(){
 const p=new URLSearchParams();
 if(archived)p.set('view','archive');
 if(pack)p.set('pack',pack);
 if(format)p.set('format',format);
 if(query)p.set('q',query);
 history.replaceState(null,'',location.pathname+(p.size?'?'+p:''));
}
function notice(text){
 $('notice').textContent=text;$('notice').hidden=!text;
}
async function member(file){
 const zip=folder.get(file.pack);
 const start=file.offset,end=start+file.compressed;
 const response=await fetch('cad/'+zip.file,{headers:{Range:'bytes='+start+'-'+(end-1)}});
 if(!response.ok)throw Error('Archive unavailable');
 let compressed=await response.blob();
 if(response.status===200)compressed=compressed.slice(start,end);
 if(compressed.size!==file.compressed)throw Error('Incomplete archive data');
 const blob=file.method===0?compressed:await new Response(compressed.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob();
 if(blob.size!==file.bytes)throw Error('Incomplete file');
 const digest=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer());
 if(Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')!==file.sha256)throw Error('File check failed');
 return blob;
}
async function download(button,file){
 const label=button.querySelector('span');
 const busy=button.closest('.entry').querySelector('.format');
 button.disabled=true;label.textContent='Preparing…';busy.textContent='…';notice('');
 try{
   const data=await member(file);
   const link=el('a');link.href=URL.createObjectURL(data);link.download=file.name;
   document.body.append(link);link.click();link.remove();
   setTimeout(()=>URL.revokeObjectURL(link.href),60000);
 }catch{
   const group=folder.get(file.pack),link=el('a','Download '+group.title+' as ZIP ↓');
   link.href='cad/'+group.file;link.download=group.file;
   notice('Couldn’t extract this file. It’s also in the collection ZIP. ');
   $('notice').append(link);$('notice').scrollIntoView({block:'nearest'});
 }finally{button.disabled=false;label.textContent='Download';busy.textContent=file.format}
}
function row(file){
 const item=el('div',null,'entry');item.dataset.kind=file.kind;item.dataset.format=file.format;
 const text=el('div'),left=el('div',null,'itemName');
 const context=file.kind==='source'?file.path.split('/').slice(1,-1).join(' / '):null;
 text.append(el('strong',file.name),el('small',[!pack&&folder.get(file.pack).title,context||names[file.kind],sizes(file.bytes)].filter(Boolean).join(' · ')));
 left.append(el('span',file.format,'format'),text);
 const button=el('button',null,'getPart');
 button.setAttribute('aria-label','Download '+file.name);
 button.append($('everything').querySelector('svg').cloneNode(true),el('span','Download'));
 button.onclick=()=>download(button,file);
 item.append(left,button);return item;
}
const normalize=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function paint(){
 const p=folder.get(pack);
 $('current').setAttribute('aria-pressed',String(!archived));
 $('archive').setAttribute('aria-pressed',String(archived));
 $('folder').value=pack;
 for(const btn of $('packs').children)btn.setAttribute('aria-pressed',String(btn.dataset.pack===pack));
 $('collection').textContent=p?.title||(archived?'Archived designs':'Current designs');
 $('packZip').hidden=!p;
 if(p){
   $('packZip').textContent='Collection ZIP · '+sizes(p.bytes)+' ↓';
   $('packZip').href='cad/'+p.file;$('packZip').download=p.file;
 }
 $('description').textContent=p?.note||(archived?'Retired designs for comparison. The archive ZIP includes the original frame and shared components.':'Use the shared dial and deck with the Premier P05 or TITAN T03 clamp. Check rim dimensions and cord clearance before printing.');
 const terms=normalize(query).split(' ');
 const subset=catalog.files.filter(f=>{
   if(folder.get(f.pack).archived!==archived||pack&&f.pack!==pack||format&&format!==f.format)return false;
   const haystack=normalize([f.path,f.kind,folder.get(f.pack).title,f.pack.startsWith('premier-')?'Premier Spike':f.pack.includes('titan')?'Spikeball':''].join(' '));
   return terms.every(word=>haystack.includes(word));
 });
 $('count').textContent=subset.length+' file'+(subset.length===1?'':'s');
 $('clearFilters').hidden=!(pack||query||format);
 $('files').replaceChildren(...subset.map(row));
 if(!subset.length)$('files').append(el('p','No matching files. Try another format or clear your filters.'));
 notice('');address();
}
async function openCatalog(){
 const response=await fetch('cad/catalog.json');
 if(!response.ok)throw Error('Could not load catalog');
 catalog=await response.json();
 $('zipSize').textContent='ZIP · '+sizes(catalog.all.bytes);
 for(const p of catalog.packs)folder.set(p.id,p);
 // Unversioned collection bookmarks follow the current model. Explicit
 // archive links and previously downloaded ZIP URLs retain their revision.
 const latest=new Map([['premier-net','premier-net-v3'],['premier-clamp','premier-p05'],['sections','sections-v3'],['sources','sources-v4']]);
 const requested=initial.get('pack');
 const selected=archived?requested:latest.get(requested)??requested;
 if(folder.has(selected)){
   pack=selected;archived=folder.get(pack).archived;
 }
 $('oldZip').textContent='Download archive · '+sizes(catalog.archive.bytes)+' ↓';
 $('current').onclick=()=>change(false);
 $('archive').onclick=()=>change(true);
 function change(old){
   if(archived===old)return;
   archived=old;query=pack=format='';$('search').value='';
   menus();paint();
 }
 function menus(){
 $('packs').replaceChildren();$('folder').replaceChildren();$('format').length=1;
 const formats=[...new Set(catalog.files.filter(f=>folder.get(f.pack).archived===archived).map(f=>f.format))].sort((a,b)=>{
   const order=x=>rank.includes(x)?rank.indexOf(x):rank.length;
   return order(a)-order(b)||a.localeCompare(b);
 });
 for(const f of formats)$('format').add(new Option(f,f));
 const listed=catalog.packs.filter(p=>p.archived===archived);
 for(const {id,title,count} of [{id:'',title:archived?'All archived files':'All current files',count:listed.reduce((n,p)=>n+p.count,0)},...listed]){
   const btn=el('button');btn.dataset.pack=id;
   btn.append(el('span',title),el('span',String(count)));
   btn.onclick=()=>{pack=id;paint()};
   $('packs').append(btn);$('folder').add(new Option(title+' ('+count+')',id));
 }
 }
 menus();
 if(Array.from($('format').options).some(o=>o.value===initial.get('format')))format=initial.get('format');
 query=initial.get('q')||'';
 $('search').value=query;$('format').value=format;
 $('search').oninput=e=>{query=e.target.value;paint()};
 $('format').onchange=e=>{format=e.target.value;paint()};
 $('folder').onchange=e=>{pack=e.target.value;paint()};
 $('clearFilters').onclick=()=>{query=pack=format='';$('search').value=$('format').value='';paint()};
 paint();$('library').hidden=false;
 if(archived||pack||query||format)$('versions').scrollIntoView({block:'start'});
}
openCatalog().catch(e=>{console.error(e);$('loadError').hidden=false});
