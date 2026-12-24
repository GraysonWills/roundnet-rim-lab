// Compact standalone glTF 2.0 athlete. Blender tooling adds the court and
// a fully deforming ball separately so the player file can be retargeted.
import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
export async function writeRigGLB(T,doc,path){
 const {bones,meshes,clips,fps}=doc;
 const gltf={asset:{version:'2.0',generator:'Roundnet Rim Lab'},scene:0,scenes:[{nodes:[0]}],
   animations:[],materials:[{name:'Player colors',doubleSided:true,pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:.76}}],
   skins:[],nodes:[],accessors:[],bufferViews:[],meshes:[]};
 const chunks=[];
 let cursor=0;
 function buffer(array,type,dim,options={}){
   const componentType=array instanceof Float32Array?5126:array instanceof Uint16Array?5123:array instanceof Uint32Array?5125:5121;
   const bytes=Buffer.from(array.buffer,array.byteOffset,array.byteLength);
   const bufferView=gltf.bufferViews.push({buffer:0,byteOffset:cursor,byteLength:bytes.length})-1;
   const pad=(4-bytes.length%4)%4;
   chunks.push(bytes,Buffer.alloc(pad));cursor+=bytes.length+pad;
   return gltf.accessors.push({componentType,count:array.length/dim,type,bufferView,...options})-1;
 }
 const vec=(...v)=>new T.Vector3(...v),mat=()=>new T.Matrix4();
 const toGL=mat().makeRotationX(-Math.PI/2),fromGL=toGL.clone().invert();
 const ids=Object.fromEntries(bones.map((b,i)=>[b.name,i]));
 const rest=bones.map(({head,tail})=>{
   const y=vec(...tail).sub(vec(...head)).normalize(),u=Math.abs(y.z)>.9?vec(1,0,0):vec(0,0,1);
   const x=vec().crossVectors(y,u).normalize(),z=vec().crossVectors(x,y);
   return toGL.clone().multiply(mat().makeBasis(x,y,z).setPosition(...head));
 });
 function local(matrix,i){
   const parent=ids[bones[i].parent];
   return parent===undefined?matrix[i]:matrix[parent].clone().invert().multiply(matrix[i]);
 }
 for(const {kind,events,samples} of clips){
  const animation={name:kind+' serve',channels:[],samplers:[],extras:{fps,events}};
  gltf.animations.push(animation);
  const poses=samples.map(f=>bones.map(({name},i)=>toGL.clone().multiply(mat().fromArray(f.pose[name])).multiply(fromGL).multiply(rest[i])));
  const time=buffer(Float32Array.from(samples,(_,j)=>j/fps),'SCALAR',1,{min:[0],max:[(samples.length-1)/fps]});
  for(const [i,b] of bones.entries()){
    const m=local(rest,i),q=new T.Quaternion().setFromRotationMatrix(m).normalize(),x=vec().setFromMatrixPosition(m);
    const node={name:b.name,translation:x.toArray(),rotation:q.toArray(),extras:{length:vec(...b.tail).distanceTo(vec(...b.head))}};
    const children=bones.flatMap((v,j)=>v.parent===b.name?[j]:[]);
    if(children.length)node.children=children;
    if(gltf.animations.length===1)gltf.nodes.push(node);
    const rotations=[],positions=[];
    let prev=q;
    for(const p of poses){
      const v=local(p,i),next=new T.Quaternion().setFromRotationMatrix(v).normalize();
      if(prev.dot(next)<0)next.set(-next.x,-next.y,-next.z,-next.w);
      rotations.push(...next.toArray());positions.push(...vec().setFromMatrixPosition(v).toArray());prev=next;
    }
    if(i)for(const [key,data,n] of [['translation',positions,3],['rotation',rotations,4]]){
      const output=buffer(Float32Array.from(data),'VEC'+n,n);
      const sampler=animation.samplers.push({input:time,output,interpolation:'LINEAR'})-1;
      animation.channels.push({sampler,target:{node:i,path:key}});
    }
  }
 }
 const inv=rest.flatMap(m=>m.clone().invert().toArray());
 gltf.skins.push({name:'Roundnet athlete',inverseBindMatrices:buffer(Float32Array.from(inv),'MAT4',16),skeleton:0,joints:bones.map((_,i)=>i)});
 const position=[],colors=[],faces=[],weights=[],joints=[];
 for(const m of meshes.filter(m=>m.joint)){
   const offset=position.length/3;
   for(const i of m.indices)faces.push(i+offset);
   for(let i=0;i<m.vertices.length/3;i++){
     position.push(...vec().fromArray(m.vertices,i*3).applyMatrix4(toGL).toArray());
     for(let j=0;j<3;j++)colors.push(Math.round(Math.min(1,Math.max(0,m.colors[i*3+j]))*255));
     colors.push(255);
     const bind=m.weights?m.weights[i].slice().sort((a,b)=>b[1]-a[1]).slice(0,4):[[m.joint,1]];
     const sum=bind.reduce((a,row)=>a+row[1],0);
     assert(sum>.9);
     for(let j=0;j<4;j++){
       const pair=bind[j];joints.push(pair?ids[pair[0]]:0);weights.push(pair?pair[1]/sum:0);
     }
   }
 }
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(position,3));
 geometry.setIndex(faces);geometry.computeVertexNormals();geometry.computeBoundingBox();
 const {min,max}=geometry.boundingBox,normals=geometry.attributes.normal;
 for(let i=0;i<normals.count;i++)if(normals.getX(i)===0&&normals.getY(i)===0&&normals.getZ(i)===0)normals.setXYZ(i,0,1,0);
 const attributes={POSITION:buffer(geometry.attributes.position.array,'VEC3',3,{min:min.toArray(),max:max.toArray()}),
   NORMAL:buffer(normals.array,'VEC3',3),COLOR_0:buffer(Uint8Array.from(colors),'VEC4',4,{normalized:true}),
   JOINTS_0:buffer(Uint8Array.from(joints),'VEC4',4),WEIGHTS_0:buffer(Float32Array.from(weights),'VEC4',4)};
 const indices=buffer(geometry.index.array,'SCALAR',1);
 for(const accessor of Object.values(attributes))gltf.bufferViews[gltf.accessors[accessor].bufferView].target=34962;
 gltf.bufferViews[gltf.accessors[indices].bufferView].target=34963;
 gltf.meshes.push({name:'Player',primitives:[{attributes,indices,material:0}]});
 gltf.scenes[0].nodes.push(gltf.nodes.push({name:'Player',mesh:0,skin:0})-1);
 gltf.buffers=[{byteLength:cursor}];
 const raw=Buffer.from(JSON.stringify(gltf)),json=Buffer.alloc(Math.ceil(raw.length/4)*4,32);
 raw.copy(json);
 const header=values=>Buffer.from(Uint32Array.from(values).buffer);
 const file=Buffer.concat([header([0x46546c67,2,28+json.length+cursor,json.length,0x4e4f534a]),json,header([cursor,0x004e4942]),...chunks]);
 await verify(T,doc,file);
 writeFileSync(path,file);
}

// Reimport every clip. Compare fingertip positions after file quantization,
// the glTF axis change, hierarchical playback and inverse bind transforms.
async function verify(T,data,raw){
 const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');
 const asset=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
 const character=asset.scene.getObjectByProperty('isSkinnedMesh',true);
 assert(character.skeleton.bones.length===53);
 assert(asset.animations.length===data.clips.length);
 const time=new T.AnimationMixer(asset.scene),back=new T.Matrix4().makeRotationX(Math.PI/2);
 for(const [i,c] of data.clips.entries()){
  const action=time.clipAction(asset.animations[i]);action.reset().play();action.setLoop(T.LoopOnce,1);action.clampWhenFinished=true;
  let err=0;
  for(const j of c.samples.keys()){
   time.setTime(j/data.fps);asset.scene.updateMatrixWorld(true);character.skeleton.update();
   for(const [name,targets] of Object.entries(c.targets)){
     const id=data.bones.findIndex(b=>b.name===name);
     const p=new T.Vector3(...data.bones[id].tail).applyMatrix4(new T.Matrix4().makeRotationX(-Math.PI/2));
     p.applyMatrix4(character.skeleton.boneInverses[id]).applyMatrix4(character.skeleton.bones[id].matrixWorld).applyMatrix4(back);
     err=Math.max(err,p.distanceTo(new T.Vector3(...targets[j])));
   }
  }
  assert(err<.0001,err);
  console.log(c.kind,'maximum fingertip export error (mm)',1000*err);
  time.stopAllAction();
 }
}
