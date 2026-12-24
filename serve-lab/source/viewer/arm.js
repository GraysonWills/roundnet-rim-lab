import { Matrix4, Quaternion, Vector3 } from 'three'

// Apply an offline two-link solution without overwriting the clips' local
// quaternion channels. The mixer may skip unchanged tracks at repeated times.
// Each link transports its own original orientation by the shortest swing.
// The three twist bones stay relative to the animated forearm.
export function createArm(root, side) {
  const upper = root.getObjectByName('UpperArm' + side)
  const lower = root.getObjectByName('Forearm' + side)
  const palm = root.getObjectByName('Palm' + side)
  if (!upper?.isBone || !lower?.isBone || !palm?.isBone ||
      lower.parent !== upper || palm.parent !== lower) {
    throw new Error('Missing shoulder → elbow → wrist chain for ' + side)
  }
  const baseUpper = new Matrix4(), baseLower = new Matrix4()
  const posedUpper = new Matrix4(), posedLower = new Matrix4()
  const v0 = new Vector3(), v1 = new Vector3(), delta = new Quaternion()
  const e0 = new Vector3(), w0 = new Vector3()
  function swing(out, original, from, to, pivot) {
    if (!(from.lengthSq() > 1e-12 && to.lengthSq() > 1e-12) ||
        !Number.isFinite(from.lengthSq() + to.lengthSq())) throw new Error('Invalid link direction')
    delta.setFromUnitVectors(from.normalize(), to.normalize())
    out.makeRotationFromQuaternion(delta).multiply(original).setPosition(pivot)
  }

  // Call immediately after mixer.update(0). E and W are world-space Vector3
  // targets in meters. No scaling or stretching is applied to meet a target.
  function updateArm(E, W) {
    const parent = upper.parent
    parent.updateWorldMatrix(true, false)
    upper.matrixAutoUpdate = lower.matrixAutoUpdate = false
    upper.updateMatrix()
    lower.updateMatrix()
    baseUpper.multiplyMatrices(parent.matrixWorld, upper.matrix)
    baseLower.multiplyMatrices(baseUpper, lower.matrix)
    const shoulder = new Vector3().setFromMatrixPosition(baseUpper)
    e0.setFromMatrixPosition(baseLower)
    w0.copy(palm.position).applyMatrix4(baseLower)
    swing(posedUpper, baseUpper, v0.subVectors(e0, shoulder), v1.subVectors(E, shoulder), shoulder)
    const elbow = lower.position.clone().applyMatrix4(posedUpper)
    swing(posedLower, baseLower, v0.subVectors(w0, e0), v1.subVectors(W, elbow), elbow)
    upper.matrix.copy(parent.matrixWorld).invert().multiply(posedUpper)
    lower.matrix.copy(posedUpper).invert().multiply(posedLower)
    upper.updateMatrixWorld(true)
    const wrist = new Vector3().setFromMatrixPosition(palm.matrixWorld)
    return { shoulder, elbow, wrist }
  }
  // Resume the original pose when switching back to raw motion.
  updateArm.reset = () => {
    upper.matrixAutoUpdate = lower.matrixAutoUpdate = true
    upper.parent.updateWorldMatrix(true, false)
    upper.updateMatrixWorld(true)
  }
  return updateArm
}
