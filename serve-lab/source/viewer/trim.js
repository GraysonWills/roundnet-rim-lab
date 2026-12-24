// The supplied GLBs have separate hand and nail skins. Removing their bones
// would also remove the original animated wrist landmark.
export function trimHand(root, side) {
  const names = ['Hand', 'index_nail', 'middle_nail', 'ring_nail', 'little_nail', 'thumb_nail']
  const skins = names.map(name => root.getObjectByName(name + side))
  const sleeve = root.getObjectByName('Forearm' + side + '_1')
  if (!sleeve?.isSkinnedMesh || skins.some(s => !s?.isSkinnedMesh)) {
    throw new Error('Unexpected hand meshes in ' + side + ' model')
  }
  for (const mesh of skins) mesh.visible = false
  // The open distal edge is ring 0..19 on all six exports. Cap it with
  // matching skin weights so a bent wrist never shows the forearm interior.
  const g = sleeve.geometry
  if (!g.userData.wristCapped) {
    const indices = Array.from(g.index.array)
    if (g.attributes.position.count !== 905 || indices.length !== 5028 ||
        indices[0] !== 0 || indices[1] !== (side === 'R' ? 1 : 20)) {
      throw new Error('Check forearm rim topology before fitting the hand')
    }
    for (let i = 1; i < 19; ++i) {
      if (side === 'R') indices.push(0, i + 1, i)
      else indices.push(0, i, i + 1)
    }
    g.setIndex(indices)
    g.userData.wristCapped = true
  }
}
