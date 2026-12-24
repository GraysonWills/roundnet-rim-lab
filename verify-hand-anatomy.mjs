// Static hand geometry checks. No ball or stroke simulation.
import assert from 'node:assert/strict';
import {createRequire,registerHooks} from 'node:module';
import {pathToFileURL} from 'node:url';
import {articulate,handPads} from './dist/hand-pads.js';

const require=createRequire(import.meta.url);
registerHooks({resolve(id,ctx,next){
  if(id!=='three')return next(id,ctx);
  const path=require.resolve(id).replace('/three.cjs','/three.module.js');
  return {url:pathToFileURL(path).href,shortCircuit:true};
}});
const {makeHand}=await import('./hand-source.js'),T=await import('three');
const hand=makeHand({wristOnly:true}),studio=makeHand();
const at=(part,i)=>handPads.findIndex(p=>p.part===part&&p.station===i);
const check=(condition,label)=>assert.ok(condition,label);
const mesh=name=>hand.getObjectByName('Hand '+name);
const finite=g=>g.attributes.position.array.every(Number.isFinite)&&g.attributes.normal.array.every(Number.isFinite);
const box=h=>new T.Box3().setFromObject(h);
check(!hand.getObjectByName('Cuff')&&studio.getObjectByName('Cuff'),'separate forearm caps');
check(box(hand).min.x>=-74&&box(studio).min.x>=-195,'wrist and sleeve length');
check(hand.getObjectByName('Skin').geometry!==studio.getObjectByName('Skin').geometry,'independent skin bind');
const shape=hand.getObjectByName('Skin').geometry,neutral=shape.attributes.position.array.slice();
for(const touch of ['palm','index','two','fingers','cup']){
  const bones=articulate(touch,.19,0);
  for(const sign of [1,-1]){
    const p={center:[.12,.15,.31],u:[0,0,1],v:[0,sign,0],w:[-1,0,0],sign,bones};
    hand.applyPose(p);studio.applyPose(p);
    const version=shape.attributes.position.version;
    hand.applyPose({...p,bones:articulate(touch,.19,0)});
    assert.equal(shape.attributes.position.version,version,'repeated hand pose must reuse skin');
    hand.updateMatrixWorld();
    check(finite(shape)&&finite(studio.getObjectByName('Skin').geometry),'skin vertices');
    const landmark=(x,y,z)=>new T.Vector3(120-z,150+sign*y,310+x);
    check(hand.localToWorld(new T.Vector3(-59,0,23)).distanceTo(landmark(-59,0,23))<1e-7,'wrist center');
    for(const part of ['thumb','index','middle','ring','little']){
      const nail=hand.getObjectByName(part+' nail');
      const {x,y,z}=bones[at(part,8)],tip=handPads[at(part,8)];
      const transformed=nail.localToWorld(new T.Vector3(tip.x,tip.y,tip.z));
      check(transformed.distanceTo(landmark(x,y,z))<1e-6,'nail alignment '+part);
    }
    for(const mode of ['skeleton','ligament','muscle','neural']){
      hand.applyPose(p,mode,.5,1);
      check(!hand.getObjectByName('Striking hand').visible,'hide surface in '+mode);
      assert.equal(mesh('bone').count,27);
      assert.equal(mesh('ligament').userData.landmarks.filter(n=>n.endsWith('collateral')).length,28);
      assert.equal(mesh('plate').count,14);
      assert.equal(mesh('ligament').visible,mode==='ligament');
      assert.equal(mesh('plate').visible,mode==='ligament');
      assert.equal(mesh('nerve').visible,mode==='neural');
      assert.equal(mesh('sensory').visible,mode==='neural');
      assert.equal(mesh('muscles').visible,mode==='muscle'||mode==='neural');
      const m=new T.Matrix4();
      hand.traverse(o=>{
        if(!o.isInstancedMesh)return;
        for(let i=0;i<o.count;i++){
          o.getMatrixAt(i,m);
          check(m.elements.every(Number.isFinite)&&m.determinant()>1e-6,'finite hand layer '+o.name);
        }
      });
      const joints=mesh('joint');
      for(const [id,label] of [[0,'MCP'],[4,'PIP'],[6,'DIP']]){
        joints.getMatrixAt(joints.userData.landmarks.indexOf('index '+label),m);
        const {x,y,z}=bones[at('index',id)];
        check(new T.Vector3().setFromMatrixPosition(m).distanceTo(new T.Vector3(x,y,z))<1e-4,'index '+label);
      }
    }
  }
}
hand.applyPose({center:[0,0,0],u:[1,0,0],v:[0,1,0],w:[0,0,1]});
assert.deepEqual(shape.attributes.position.array,neutral);
check(!hand.getObjectByName('Hand anatomy').visible,'hide anatomy when returning to the player');
console.log('Hand fit passed for both sides and all five contact postures. 27 bone shapes, 28 collateral paths and 14 volar plates.');
