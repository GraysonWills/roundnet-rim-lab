import template from './page.html'
import notes from './notes.html'
import limits from './limits.html'
import {studioTabs} from '../../../studio-tabs.js'

const {links,holder}=studioTabs('lab')
export const host=document.getElementById('swingHost')
export const root=host.attachShadow({mode:'open'})
root.innerHTML=template.replace('@@NOTES@@',()=>notes).replace('@@LIMITS@@',()=>limits)
const names=['cut','reverse','dooley','drop']
const params=new URLSearchParams(location.search)
const set=params.get('set')==='T'?'T':'P'
const angle=String(Number.isInteger(+params.get('angle'))&&params.has('angle')&&+params.get('angle')>=0&&+params.get('angle')<=32?+params.get('angle'):17)
const read=(key,values,defaultValue)=>values.includes(params.get(key))?params.get(key):defaultValue
export const initial={
 take:Math.max(0,names.indexOf(params.get('lab'))),
 hand:read('hand',['R','L'],'R'),
 brand:read('ballId',['P','T'],params.has('set')?set:'T'),
 stroke:+read('stroke',['0','1'],'1'),
 grip:+read('grip',['0','1'],'1'),
 mode:read('mode',['touch','fly','move'],'move'),
 count:+read('count',['1','2','3'],'2'),
 variant:+read('var',['0','1','2','3'],'0')
}
const copy=document.createElement('button')
copy.type='button'
copy.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 15 6-6m-4-3 2-2a5 5 0 0 1 7 7l-3 3M7 10l-3 3a5 5 0 0 0 7 7l2-2"/></svg><span>Copy shot link</span>'
copy.title='Copy shot link'
copy.setAttribute('aria-live','polite')
holder.append(copy)
let timer
copy.onclick=async()=>{
 try{
   await navigator.clipboard.writeText(location.href)
   copy.querySelector('span').textContent='Copied'
   copy.classList.add('copied')
   clearTimeout(timer)
   timer=setTimeout(()=>{copy.querySelector('span').textContent='Copy shot link';copy.classList.remove('copied')},1800)
 }catch{window.prompt('Copy this shot link',location.href)}
}

// Only share comparable inputs. Grip and finger variations do not carry over
// to the separate rim, detailed hand and body solvers.
export function connect({hand,take,ball,mode,count,stroke,grip,var:variant}){
 const serve=names[take],pair={set,ballId:ball,angle}
 const gear='./?'+new URLSearchParams(pair)
 document.getElementById('modelTab').href=gear+'#model'
 document.getElementById('flightTab').href=gear+'#flight'
 links.rim.href='studio.html?'+new URLSearchParams({...pair,serve,hand})
 links.edit.href='studio.html?'+new URLSearchParams({...pair,hand,shot:serve==='dooley'?'cut':serve})
 links.body.href='motion.html?'+new URLSearchParams({host:set,ballId:ball,angle,serve,hand})
 const link=new URL(location.href)
 link.search=new URLSearchParams({lab:serve,...pair,hand,mode,count,stroke,grip,var:variant})
 history.replaceState(null,'',link)
}
