// Rim setup, Hand settings and Full body share one top-level tab.
export function studioTabs(active){
 const holder=document.createElement('div')
 holder.className='studioTools shell'
 const group=document.createElement('div')
 group.className='studyLinks'
 group.setAttribute('role','navigation')
 group.setAttribute('aria-label','Shot studio tools')
 const routes=[
   ['rim','Rim & lip','studio.html'],
   ['lab','Serve Lab','studio.html?lab=cut']
 ]
 const current=active==='lab'?'lab':'rim'
 const links={}
 for(const [key,label,path] of routes){
   const a=document.createElement('a')
   a.href=key===active?'':path
   a.textContent=label
   if(key===current)a.setAttribute('aria-current','page')
   a.dataset.tool=key
   group.append(a)
   links[key]=a
 }
 holder.append(group)
 document.querySelector('body>header').after(holder)
 return {links,holder}
}

export function labLink({serve,hand,ballId,set,angle}){
 const lab=['reverse','drop','dooley'].includes(serve)?serve:'cut'
 return 'studio.html?'+new URLSearchParams({lab,hand,ballId:ballId||set,set,angle})
}
