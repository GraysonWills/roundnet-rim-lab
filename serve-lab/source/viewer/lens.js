import * as T from 'three'

// A second orthographic view of the same shell and orientation. Marks rotate in
// material coordinates. The inset stays above the court while the main camera orbits.
export function lens(renderer,stage){
 const scene=new T.Scene()
 const cam=new T.OrthographicCamera(-.061,.061,.061,-.061,.01,4)
 cam.position.set(0,1,0)
 const spot=new T.DirectionalLight(0xfff5e2,1.7)
 spot.position.set(1,4,3)
 const rig=new T.Group()
 rig.matrixAutoUpdate=false
 scene.add(spot,new T.HemisphereLight(0xfaffff,0xe6e8dd,2.0),rig)
 const dotGeometry=new T.SphereGeometry(.0064,18,12)
 const dots=[0x204865,0xd14417,0x006963].map(color=>new T.MeshBasicMaterial({color}))
 const pins=Array.from({length:9},(_,i)=>{
   const z=1-2*(i+.5)/9,a=i*2.39996,r=Math.sqrt(1-z*z)
   const p=new T.Mesh(dotGeometry,dots[i%3])
   p.position.set(Math.cos(a)*r,z,Math.sin(a)*r)
   p.scale.setScalar(i%3===1?1:.72)
   rig.add(p)
   return p
 })
 const label=stage.querySelector('#lens')
 const models=new Map()
 let current=null
 return (active,src,F,radius)=>{
  label.hidden=!active
  if(!active)return
  if(!models.has(src)){
    const mat=src.material.clone()
    mat.transparent=false;mat.depthWrite=true;mat.opacity=1
    models.set(src,new T.Mesh(src.geometry,mat))
  }
  const obj=models.get(src)
  if(obj!==current){
   current?.removeFromParent()
   rig.add(obj)
   current=obj
   for(const pin of pins)pin.position.setLength(radius-.003)
  }
  if(label.getAttribute('aria-pressed')==='true'){
    cam.position.copy(F).negate()
    cam.up.set(0,1,0)
  }else{
    cam.position.set(0,1,0)
    cam.up.copy(F)
  }
  cam.lookAt(0,0,0)
  rig.matrix.copy(src.matrixWorld).setPosition(0,0,0)
  rig.matrixWorldNeedsUpdate=true
  const w=stage.clientWidth,h=stage.clientHeight
  const side=Math.round(Math.min(132,w*.215,h*.24)),top=Math.round(h*.61)-Math.round(side*.5)
  const left=w-side-14
  label.style.right='12px';label.style.top=top+side+1+'px'
  label.style.width=side+4+'px'
  renderer.autoClear=false
  renderer.setViewport(left,h-top-side,side,side)
  renderer.clearDepth()
  renderer.render(scene,cam)
  renderer.setViewport(0,0,w,h)
  renderer.autoClear=true
 }
}
