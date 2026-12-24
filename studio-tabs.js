// Shared navigation for the four independent experiments in Shot Studio.
// Keep existing editor links so their parameter builders still own all settings.
export function studioTabs(active){
 const holder=document.createElement('div')
 holder.className='studioTools shell'
 const group=document.createElement('div')
 group.className='studyLinks'
 group.setAttribute('role','navigation')
 group.setAttribute('aria-label','Shot studio tools')
 const routes=[
   ['lab','Serve Lab','studio.html'],
   ['rim','Rim & lip','studio.html?serve=cut'],
   ['edit','Hand settings','studio.html?shot=cut'],
   ['body','Full body','motion.html']
 ]
 const ids={rim:{edit:'editServe',body:'bodyServe'},edit:{rim:'serveHome',body:'moveTab'},body:{edit:'toStudio'}}
 const links={}
 for(const [key,label,path] of routes){
   const id=ids[active]?.[key]
   const a=id?document.getElementById(id):document.createElement('a')
   if(!id)a.href=path
   a.textContent=label
   if(key===active)a.setAttribute('aria-current','page')
   a.dataset.tool=key
   group.append(a)
   links[key]=a
 }
 holder.append(group)
 document.querySelector('main .switcher')?.remove()
 document.querySelector('body>header').after(holder)
 return {links,holder}
}

export function labLink({serve,hand,ballId,set,angle}){
 const lab=['reverse','drop','dooley'].includes(serve)?serve:'cut'
 return 'studio.html?'+new URLSearchParams({lab,hand,ballId:ballId||set,set,angle})
}
