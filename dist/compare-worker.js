import {evaluate} from './compare.js';
self.onmessage=({data})=>{
 try{self.postMessage(evaluate(data))}
 catch(e){self.postMessage({score:null,reasons:[e.message]})}
};
