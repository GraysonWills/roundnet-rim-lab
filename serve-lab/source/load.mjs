import fs from 'node:fs'
const home=fs.existsSync('models/R/track.json')?'models':'../models'
export function rigFor(j,hand=1,base=home){
 const id=(j===2?'D':j===3?'B':'')+(hand===1?'R':'L')
 const {frames,clips}=JSON.parse(fs.readFileSync(base+'/'+id+'/track.json'))
 return {frames,clip:clips[j===1?1:0]}
}
export const drives=[0,1,2,3].map(i=>JSON.parse(fs.readFileSync('fit'+i+'.json')).drive)
export const setup=(j,mods={})=>({j,hand:1,ball:'T',finish:2,drive:drives[j],...mods})
