import {makeMotion} from './motion.js'
import {setup,rigFor} from './load.mjs'
import {strike} from './contact.mjs'
import {approach,basis,settings,run,norm,sub,add,mul,dot,cross} from './model.mjs'
import fs from 'node:fs'
const j=+process.argv[2]
const rnd=v=>v.map(x=>+x.toFixed(3))
const args=setup(j),rig=rigFor(j)
const evalShot=(dr,opts={})=>{
 const t=performance.now()
 const a={...args,drive:dr,quad:2,...opts}
 const motion=makeMotion(rig,a)
 const hit=strike(a,motion,true),{local}=basis(hit.origin)
 const arrival=local(approach(hit.pos,hit.vel,hit.spin,.2032+hit.R,settings(a.ball)).p)
 const e=sub([hit.u[0],arrival[0],arrival[1]],[[6.45,-.12,0],[6.25,-.12,0],[6.4,-.12,0],[4.65,-.10,0]][j])
 console.log(j,Math.round(performance.now()-t),rnd(dr),rnd(hit.u),rnd(arrival),hit.axes.map(Math.round),Math.round(hit.maxDent*1e3),hit.pads.map(p=>Math.round(100*p.impulse)),Math.round(1000*hit.last))
 return {e,hit}
}
const solve=(M,b)=>M.map((col,i)=>{const c=cross(M[(i+1)%3],M[(i+2)%3]);return dot(b,c)/dot(col,c)})
let X=process.argv[3]?JSON.parse(process.argv[3]):args.drive
let best={err:Infinity}
for(let k=0;k<+(process.argv[4]||1);k++){
 const {e,hit}=evalShot(X)
 if(norm(e)<best.err)best={err:norm(e),drive:X}
 if(norm(e)<.005||!process.argv[4])break
 const J=[.013,.008,.008].map((step,i)=>{const p=X.slice();p[i]+=step;return mul(sub(evalShot(p).e,e),1/step)})
 const d=solve(J,e)
 const scale=Math.max(1,Math.abs(d[0])/.24,Math.abs(d[1])/.18,Math.abs(d[2])/.14)
 X=X.map((v,i)=>i>2?v:v-d[i]/scale)
}
if(process.argv[4])fs.writeFileSync('fit'+j+'.json',JSON.stringify(best))
