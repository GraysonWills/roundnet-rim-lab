import {netWeave} from './dist/net-specs.js';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { contour, railGeometry, profiles } from './rail.js';

// Millimeters, Z up. Shape references come from current replacement and
// assembly photos. Foot contours, attachment spacing and lacing are estimates.
const R = profiles.R, top = profiles.height, turn = 2 * Math.PI, bay = turn / 5;
const graphite = 0x20272f, trim = 0x151c24, cord = 0x232b34;
const box = (w, d, h, r) => new RoundedBoxGeometry(w, d, h, 1, r);
const polar = (radius, a, z) => new T.Vector3(radius * Math.cos(a), radius * Math.sin(a), z);
const round = x => Math.sign(x) * Math.pow(Math.abs(x), .42);

// Smooth loft of a closed section around a succession of stations.
function loft(stations, sides, point, caps = true) {
  const vertices = [], faces = [];
  for (let i = 0; i <= stations; i++) {
    for (let j = 0; j < sides; j++) {
      vertices.push(...point(i / stations, turn * j / sides));
      if (!i) continue;
      const p = i * sides + j, q = i * sides + (j + 1) % sides;
      faces.push(p - sides, q - sides, p, p, q - sides, q);
    }
  }
  if (caps) {
    const n = stations * sides;
    for (let j = 1; j < sides - 1; j++) faces.push(0, j + 1, j, n, n + j, n + j + 1);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  g.setIndex(faces);
  g.computeVertexNormals();
  return g;
}

function premierLeg(mount, bottom) {
  // The two legs run from the midspan clip down into an inward-facing
  // horseshoe. Only the space between the toes stays open.
  mount(box(36, 86, 9, 3), 0xe6ebef, 479, 0, bottom - 2);
  mount(box(31, 78, 12, 4), trim, 479, 0, bottom - 10);
  mount(box(25, 60, 11, 3), graphite, 477, 0, bottom - 20);
  const shoe = loft(48, 16, (t, a) => {
    // The loop sweeps from toe to toe under the center of the net.
    const phi = turn - .77 - (turn - 1.54) * t;
    const radius = 53 + (9 + 2 * Math.cos(phi)) * round(Math.cos(a));
    const z = (9 + 2 * Math.cos(phi)) * (1 + round(Math.sin(a)));
    return [445 + radius * Math.cos(phi), radius * Math.sin(phi), z];
  }, false);
  mount(shoe, graphite);
  for (const sign of [-1, 1]) {
    const arch = loft(24, 20, (t, a) => {
      // Smooth flare at the ground and a slender inward curve above it.
      const u = 1 - t, root = u ** 5;
      const x = 479 + 5 * root - 9 * Math.sin(Math.PI * t);
      const y = sign * (27 + 6 * u + 9 * root);
      const wide = 11.5 + 5 * root + 1.5 * t;
      const deep = 15.5 + 5 * root;
      return [x + deep * round(Math.cos(a)), y + wide * round(Math.sin(a)), (bottom - 9) * t];
    });
    mount(arch, graphite);
    for (const [z, r, y] of [[31, 492.5, 35], [90, 486.5, 29]]) {
      mount(new T.CylinderGeometry(3.1, 3.1, 2.2, 12).rotateZ(Math.PI / 2), 0x0a0f14, r, sign * y, z);
    }
  }
}

function titanLeg(mount, bottom) {
  // A broad, bowed folding blade shares the arc of the hub. The base
  // thickens and flares in both directions toward the ground.
  const blade = loft(19, 64, (t, a) => {
    const u = 1 - t;
    const width = 89 + 21 * u;
    const radius = 478 + (19 + 6 * u) * round(Math.cos(a));
    const phi = width / 478 * round(Math.sin(a));
    return [radius * Math.cos(phi), radius * Math.sin(phi), t * (bottom - 1.4)];
  });
  mount(blade, graphite);
  mount(box(30, 102, 7, 2.5), trim, 478, 0, bottom - 1);
  mount(box(5.5, 22, 11, 2.1), 0x0f141b, 495, 0, bottom - 6);
  mount(box(5.5, 7, 12, 1.8), 0x3d4651, 499, 0, bottom - 1.3);
  for (const sign of [-1, 1]) {
    mount(new T.CylinderGeometry(4.5, 4.5, 2.5, 14), trim, 474, sign * 86, bottom - 8);
  }
}

// All lacing starts at the actual pinned weave nodes. A smaller playing
// field gets a longer lead-in while the original rail and hooks stay put.
const bedZ=top-1.65;
function wrap(k, weave, hooks, add) {
  const {width,depth,outer}=profiles[k],bottom=top-depth;
  const radius=1000*weave.spec.cordRadius,lip=R+width;
  const ends=weave.points.filter(p=>p[2]).map(([x,y])=>Math.atan2(y,x)).sort((a,b)=>a-b);
  const pitch=turn/ends.length;
  // The strand follows the sampled rounded shoulder, offset by its radius.
  // Offset the over-crossing strand slightly further out of the rail.
  const section=contour(outer);
  const crest=section.reduce((i,v,j)=>v.y>section[i].y?j:i,0);
  const outside=section.reduce((i,v,j)=>v.x>section[i].x?j:i,0);
  const path=[[1000*weave.spec.radius,bedZ,0,0],[R+6,top+radius+.1,0,1]];
  for(let j=crest;j<=outside;j++){
    const a=section[j],b=section[j+1],c=section[j-1];
    const t=a.clone().sub(c).normalize().add(b.clone().sub(a).normalize()).normalize();
    // Account for the chords of the rendered wrap on the longer outer slope.
    // The 3.5 mm braid otherwise clips the Premier wall between stations.
    const pad=radius+(k==='P' ? .5 : .23);
    path.push([a.x-t.y*pad,top+a.y+t.x*pad,-t.y,t.x]);
  }
  // The hem is seated against each projecting hook. Its unsupported spans
  // sag slightly, with a longer span at a TITAN folding hub.
  const anchors=hooks.map(a=>(a+turn)%turn).sort((a,b)=>a-b);
  function hem(angle){
    const a=(angle%turn+turn)%turn;
    const i=anchors.findIndex(h=>h>a);
    const start=i===0?anchors.at(-1)-turn:i===-1?anchors.at(-1):anchors[i-1];
    const end=i===-1?anchors[0]+turn:anchors[i];
    const sag=Math.sin(Math.PI*(a-start)/(end-start))**2;
    return polar(lip+radius+.75*sag,a,bottom-2.4-.048*lip*(end-start)*sag);
  }
  const knots=anchors.flatMap((a,i)=>{
    const b=anchors[i+1]??anchors[0]+turn;
    return Array.from({length:10},(_,j)=>hem(a+(b-a)*j/10));
  });
  const hemCurve=new T.CatmullRomCurve3(knots,true);
  add(new T.TubeGeometry(hemCurve,knots.length*2,radius,6,true),cord);

  // Continue alternating strands in opposite directions to form the side
  // diamonds. Each one terminates on the same hem and starts on the bed.
  const length=[0];
  for(let i=1;i<path.length;i++)length.push(length.at(-1)+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
  const gather=ends.reduce((sum,a,i)=>sum+a-i*pitch,0)/ends.length;
  for(const [j,a] of ends.entries()){
    const sign=j%2?1:-1;
    const heading=(s)=>a+Math.min(1,s/40)*(gather+j*pitch-a)+sign*.83*s/(R+22);
    const pts=path.map(([r,z,nx,nz],i)=>{
      const s=length[i],lift=.33*radius*(1+sign*Math.cos(s*2*Math.PI/(pitch*R)));
      return polar(r+nx*lift,heading(s),z+nz*lift);
    });
    pts.push(hem(heading(length.at(-1)+5)));
    add(new T.TubeGeometry(new T.CatmullRomCurve3(pts),24,radius,6),cord);
  }
  return {hookCount:anchors.length,wrapCount:ends.length};
}

// This mesh includes the rim, legs, hook seats and lacing. The dynamic
// crossing cords are a separate mesh so they never double up in replay.
export function frame(titan,q={}) {
  const k = titan ? 'T' : 'P', parts = [];
  const { width, depth } = profiles[k];
  const accent = titan ? 0xffcc10 : 0xf0f3fc;
  const bottom = top - depth;
  function add(part, tint) {
    const g = part.index ? part.toNonIndexed() : part;
    g.deleteAttribute('uv');
    const color = new T.Color(tint);
    const colors = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) color.toArray(colors, i);
    g.setAttribute('color', new T.BufferAttribute(colors, 3));
    parts.push(g);
  }
  const joint = 80 / (R + 18),hooks=[];
  function hook(a,tint) {
    hooks.push(a);
    add(box(7, titan ? 10 : 9, 11, 1.5).translate(R + width - 3.5, 0, bottom - 2).rotateZ(a),tint);
    add(box(4.5, titan ? 10 : 9, 3.2, 1.2).translate(R + width + 1, 0, bottom - 6.2).rotateZ(a),tint);
  }
  const section = (a, b, color) => add(railGeometry(k, a, b, { socket: false }).translate(0, 0, top), color);
  for (let j = 0; j < 5; j++) {
    const mid = (j + (titan ? 0 : .25)) * bay;
    const leg = mid + (titan ? bay / 2 : 0);
    const mount = (g, tint, r = 0, y = 0, z = 0) => add(g.translate(r, y, z).rotateZ(leg), tint);
    if (titan) {
      section(mid - bay / 2 + joint, mid + bay / 2 - joint, accent);
      section(leg - joint, leg + joint, trim);
      titanLeg(mount, bottom);
    } else {
      section(mid - bay / 2 + .0015, mid + bay / 2 - .0015, accent);
      // Slightly darker join at the end of the curved white molding.
      const seam = mid + bay / 2;
      section(seam - .0015, seam + .0015, 0x9eabb9);
      premierLeg(mount, bottom);
    }
    // Photo-based estimates. Five projections per yellow span, a hub
    // pickup at the folding leg and twelve per white Premier arc.
    if(titan)hook(leg,trim);
    const n = titan ? 5 : 12;
    const pitch = titan ? (bay - 2 * joint - .078) / 4 : bay / 12;
    for (let i = 0; i < n; i++) {
      const a = mid + pitch * (i - (n - 1) / 2);
      hook(a,accent);
    }
  }

  const fit=wrap(k,netWeave(q),hooks,add);
  const mesh = new T.Mesh(mergeGeometries(parts), new T.MeshStandardMaterial({
    color: 0xffffff, vertexColors: true, roughness: .55, metalness: .04
  }));
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.name = titan ? 'TITAN reference' : 'Premier reference';
  mesh.userData.netFit=fit;
  return mesh;
}

// The contact solver and the viewer use the same ordered runs and pinned
// endpoints. Each animated station is placed on a specific solver node.
export function wovenNet(q={}) {
  const {spec,points,runs}=netWeave(q),sides=6,radius=1000*spec.cordRadius;
  const stations=[],indices=[],lineRadius=spec.radius*1000;
  for (const [i,run] of runs.entries()) {
    const vertical=i>=spec.count,along=vertical?1:0;
    for (const [j,id] of run.entries()) {
      const a=run[Math.max(0,j-1)],b=run[Math.min(run.length-1,j+1)];
      const [x,y,locked]=points[id];
      const phase=i%spec.count-spec.half+j-(run.length-1)/2;
      const lift=locked?0:(vertical?-1:1)*(phase%2?-1:1)*radius*.8;
      const base=stations.length*sides;
      stations.push({id,a,b,x:x*1000,y:y*1000,z:bedZ+lift,vertical,span:1000*(points[b][along]-points[a][along])});
      if(j)for(let k=0;k<sides;k++){
        const p=base+k,next=base+(k+1)%sides;
        indices.push(p-sides,next-sides,p,next-sides,next,p);
      }
    }
  }
  const geometry=new T.BufferGeometry(),xyz=new Float32Array(3*stations.length*sides),normals=xyz.slice();
  const ring=Array.from({length:sides},(_,i)=>[Math.cos(turn*i/sides),Math.sin(turn*i/sides)]);
  geometry.setAttribute('position',new T.BufferAttribute(xyz,3).setUsage(T.DynamicDrawUsage));
  geometry.setAttribute('normal',new T.BufferAttribute(normals,3).setUsage(T.DynamicDrawUsage));
  geometry.setIndex(indices);
  const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({
    color:0x283540,roughness:.48,metalness:.04,emissive:0x080d12
  }));
  mesh.name='Woven net';
  mesh.receiveShadow=true;mesh.frustumCulled=false;
  function updateFrame(f){
    const h=f.net;
    if(h.length!==points.length)throw RangeError('Net frame does not match the selected weave');
    let n=0;
    for(const {id,a,b,x,y,z,vertical,span} of stations){
      // Rotate each circular section with the slope of its deformed strand.
      const slope=(h[b]-h[a])/span,up=1/Math.sqrt(1+slope*slope);
      for(const [c,s] of ring){
        const u=-s*slope*up;
        const nx=vertical?-c:u,ny=vertical?u:c,nz=s*up;
        normals[n]=nx;xyz[n++]=x+radius*nx;
        normals[n]=ny;xyz[n++]=y+radius*ny;
        normals[n]=nz;xyz[n++]=z+h[id]+radius*nz;
      }
    }
    geometry.attributes.position.needsUpdate=true;
    geometry.attributes.normal.needsUpdate=true;
  }
  // Legacy bench shots supply only one radial displacement in millimeters.
  // The studio instead passes every solved crossing through updateFrame.
  const bench={net:new Float32Array(points.length)};
  let lastDepth=0,lastX,lastY;
  function update(x,y,depth){
    depth=Math.max(0,depth);
    if(depth===lastDepth&&(depth===0||(x===lastX&&y===lastY)))return;
    lastX=x;lastY=y;lastDepth=depth;
    const width=Math.max(1,Math.min(110,lineRadius-Math.hypot(x,y)));
    for(const [id,[u,v,pinned]] of points.entries()){
      const d2=(1000*u-x)**2+(1000*v-y)**2;
      const f=T.MathUtils.clamp((lineRadius-1000*Math.hypot(u,v))/width,0,1);
      bench.net[id]=pinned?0:-depth*Math.exp(-d2/(2*130**2))*f*f*(3-2*f);
    }
    updateFrame(bench);
  }
  updateFrame(bench);
  return {mesh,updateFrame,update};
}

export function makeHost() {
  const group = new T.Group(), net = wovenNet(), premier = frame(false), titan = frame(true);
  group.add(premier, titan, net.mesh);
  function setHost(k) {
    titan.visible = k === 'T';
    premier.visible = !titan.visible;
  }
  setHost('P');
  return {group, setHost, update: net.update};
}
