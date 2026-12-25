// Mount origin in mm from set center. Mass and centroid estimates are SI.
// Clamp entries are net changes from the original 170 g dial module at
// full nominal density, with the old Premier assembly translated first.
export const mounts={
 P:{id:'P07',radius:498.2,addonX:.551,clampMass:.1512491,clampX:.4827584,clampY:-.0104751,clampZ:.1379024},
 T:{id:'T03',radius:484.2,addonX:.537,clampMass:.133,clampX:.48126,clampY:0,clampZ:.12344}
};
export function frameBalance({host,withLip}){
 const m=mounts[host];
 const mass=2.6+(withLip?.17+m.clampMass:0);
 const x=withLip?(.17*m.addonX+m.clampMass*m.clampX)/mass:0;
 return {mass,x};
}
