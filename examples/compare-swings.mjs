// Recompute any of the interactive sweeps. For example,
// node examples/compare-swings.mjs cut P T R
import {alternatives,evaluate,rank} from '../dist/compare.js';
import {build,names} from '../dist/approach.js';
const [serve='cut',set='P',ballId='T',hand='R']=process.argv.slice(2);
if(!Object.hasOwn(names,serve)||![set,ballId].every(x=>['P','T'].includes(x))||!['L','R'].includes(hand))throw Error('Choose serve, set P/T, ball P/T and hand L/R.');
const rows=[];
for(const [index,c] of alternatives({serve,set,ballId,hand,angle:17,lipOn:true,...Object.fromEntries(Object.entries(build).map(([k,v])=>[k,v[3]]))}).entries()){
 const result=evaluate(c);
 rows.push({index,c,result});
 console.log(JSON.stringify({index,c,result}));
}
const best=rank(rows)[0];
console.error('Best passing trial for',serve,set,ballId,hand,best?.index??'none');
