import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Movable surfaces: geometry and hinge helpers.
//
// A wing, tailplane or fin is lofted in pieces. Each piece is a closed "slab"
// covering part of the chord over part of the span, so a flap, aileron, slat,
// spoiler, elevator or rudder can be cut out of the fixed structure as its
// own solid and then swung on a hinge line.
// ---------------------------------------------------------------------------

const lerp = (a, b, t) => a + (b - a) * t;

// chordwise sample spacing: cluster points where the section curves hardest
function spacing(c0, c1, n) {
  const atLe = c0 < 1e-4;
  const atTe = c1 > 1 - 1e-4;
  const out = [];
  for (let k = 0; k <= n; k++) {
    const f = k / n;
    let g = f;
    if (atLe && atTe) g = (1 - Math.cos(Math.PI * f)) / 2;
    else if (atLe) g = 1 - Math.cos((Math.PI * f) / 2);
    out.push(c0 + (c1 - c0) * g);
  }
  return out;
}

/**
 * Loft a closed slab.
 *   point(s, c, upper) -> THREE.Vector3   surface point at span station s, chord fraction c
 *   upper / lower      [c0, c1] or (s) => [c0, c1], the chord range kept on each surface
 *   nose               roundness of the forward face (0 = flat cut), as a fraction of its height
 * Every face gets its own vertices so the cut edges stay crisp.
 */
export function buildSlabGeometry({
  s0,
  s1,
  steps = 8,
  point,
  upper = [0, 1],
  lower = upper,
  n = 8,
  nose = 0,
  noseSteps = 6,
  capStart = true,
  capEnd = true,
}) {
  const range = (r, s) => (typeof r === 'function' ? r(s) : r);
  const stations = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const s = lerp(s0, s1, t);
    const [u0, u1] = range(upper, s);
    const [l0, l1] = range(lower, s);
    const cu = spacing(u0, u1, n);
    const cl = spacing(l0, l1, n);
    const up = cu.map((c) => point(s, c, true));
    const lo = cl.map((c) => point(s, c, false));
    // forward face: flat, or a half-ellipse bulging ahead of the cut
    const front = [up[0]];
    if (nose > 0) {
      const mid = up[0].clone().add(lo[0]).multiplyScalar(0.5);
      const half = up[0].clone().sub(lo[0]).multiplyScalar(0.5);
      const fwd = up[0].clone().sub(up[1]).add(lo[0]).sub(lo[1]).normalize();
      const depth = half.length() * nose;
      for (let j = 1; j < noseSteps; j++) {
        const a = (Math.PI * j) / noseSteps;
        front.push(
          mid
            .clone()
            .addScaledVector(half, Math.cos(a))
            .addScaledVector(fwd, depth * Math.sin(a))
        );
      }
    }
    front.push(lo[0]);
    stations.push({ t, up, lo, cu, cl, front });
  }

  const pos = [];
  const uv = [];
  const idx = [];
  const tmpA = new THREE.Vector3();
  const tmpB = new THREE.Vector3();
  const tmpN = new THREE.Vector3();

  // add a (rows × cols) grid of points and wind it so it faces `outward`
  const addGrid = (rows, uvs, outward) => {
    const base = pos.length / 3;
    const cols = rows[0].length;
    rows.forEach((row, i) =>
      row.forEach((p, j) => {
        pos.push(p.x, p.y, p.z);
        uv.push(uvs ? uvs[i][j][0] : j / Math.max(cols - 1, 1), uvs ? uvs[i][j][1] : i / Math.max(rows.length - 1, 1));
      })
    );
    const tris = [];
    for (let i = 0; i < rows.length - 1; i++) {
      for (let j = 0; j < cols - 1; j++) {
        const a = base + i * cols + j;
        const b = a + 1;
        const c = a + cols;
        const d = c + 1;
        tris.push([a, c, b], [b, c, d]);
      }
    }
    let flip = false;
    for (const [a, b, c] of tris) {
      const pa = new THREE.Vector3().fromArray(pos, a * 3);
      tmpA.fromArray(pos, b * 3).sub(pa);
      tmpB.fromArray(pos, c * 3).sub(pa);
      tmpN.crossVectors(tmpA, tmpB);
      if (tmpN.lengthSq() > 1e-12) {
        flip = tmpN.dot(outward) < 0;
        break;
      }
    }
    for (const [a, b, c] of tris) {
      if (flip) idx.push(a, c, b);
      else idx.push(a, b, c);
    }
  };

  const first = stations[0];
  const mid = Math.floor(n / 2);
  const thick = first.up[mid].clone().sub(first.lo[mid]);
  if (thick.lengthSq() < 1e-10) thick.copy(stations[steps].up[mid]).sub(stations[steps].lo[mid]);
  const chordwise = first.up[n].clone().sub(first.up[0]);
  const spanwise = stations[steps].up[mid].clone().sub(first.up[mid]);

  addGrid(
    stations.map((st) => st.up),
    stations.map((st) => st.cu.map((c) => [c, st.t])),
    thick
  );
  addGrid(
    stations.map((st) => st.lo),
    stations.map((st) => st.cl.map((c) => [c, st.t])),
    thick.clone().negate()
  );
  addGrid(
    stations.map((st) => [st.up[n], st.lo[n]]),
    null,
    chordwise
  );
  addGrid(
    stations.map((st) => st.front),
    null,
    chordwise.clone().negate()
  );

  const addCap = (st, outward) => {
    const ring = [...st.up, ...[...st.lo].reverse(), ...st.front.slice(1, -1).reverse()];
    const centre = new THREE.Vector3();
    ring.forEach((p) => centre.add(p));
    centre.multiplyScalar(1 / ring.length);
    const base = pos.length / 3;
    pos.push(centre.x, centre.y, centre.z);
    uv.push(0.5, st.t);
    ring.forEach((p) => {
      pos.push(p.x, p.y, p.z);
      uv.push(0.5, st.t);
    });
    let flip = false;
    for (let k = 0; k < ring.length; k++) {
      tmpA.copy(ring[k]).sub(centre);
      tmpB.copy(ring[(k + 1) % ring.length]).sub(centre);
      tmpN.crossVectors(tmpA, tmpB);
      if (tmpN.lengthSq() > 1e-12) {
        flip = tmpN.dot(outward) < 0;
        break;
      }
    }
    for (let k = 0; k < ring.length; k++) {
      const a = base + 1 + k;
      const b = base + 1 + ((k + 1) % ring.length);
      if (flip) idx.push(base, b, a);
      else idx.push(base, a, b);
    }
  };
  if (capStart) addCap(first, spanwise.clone().negate());
  if (capEnd) addCap(stations[steps], spanwise);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// outline of a surface's upper skin, as line segments lifted just clear of it
export function buildOutlineGeometry({ s0, s1, steps = 8, point, range, lift = 0.006, liftDir = new THREE.Vector3(0, 1, 0) }) {
  const r = (s) => (typeof range === 'function' ? range(s) : range);
  const pts = [];
  const at = (s, c) => point(s, c, true).addScaledVector(liftDir, lift);
  const seg = (a, b) => pts.push(a.x, a.y, a.z, b.x, b.y, b.z);
  for (const which of [0, 1]) {
    let prev = null;
    for (let i = 0; i <= steps; i++) {
      const s = lerp(s0, s1, i / steps);
      const p = at(s, r(s)[which]);
      if (prev) seg(prev, p);
      prev = p;
    }
  }
  for (const s of [s0, s1]) {
    const [c0, c1] = r(s);
    let prev = null;
    for (let k = 0; k <= 6; k++) {
      const p = at(s, lerp(c0, c1, k / 6));
      if (prev) seg(prev, p);
      prev = p;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  return geo;
}

/**
 * Put objects on a hinge. `a` → `b` is the hinge line in the parent's frame;
 * positive angles follow the right-hand rule about that direction.
 */
export function makeHinged(objects, a, b) {
  const pivot = new THREE.Group();
  pivot.position.copy(a);
  for (const o of [].concat(objects)) {
    // objects built in place have their geometry re-based on the hinge; ones
    // that were positioned (scaled primitives) are simply moved
    if (o.geometry && o.position.lengthSq() === 0) o.geometry.translate(-a.x, -a.y, -a.z);
    else o.position.sub(a);
    pivot.add(o);
  }
  pivot.userData.hinge = { origin: a.clone(), axis: b.clone().sub(a).normalize() };
  return pivot;
}

const tmpOffset = new THREE.Vector3();
export function setHinge(pivot, angle, dx = 0, dy = 0, dz = 0) {
  const h = pivot.userData.hinge;
  pivot.quaternion.setFromAxisAngle(h.axis, angle);
  pivot.position.copy(h.origin).add(tmpOffset.set(dx, dy, dz));
}

// move `current` towards `target` by at most `step`
export function approach(current, target, step) {
  if (current < target) return Math.min(target, current + step);
  if (current > target) return Math.max(target, current - step);
  return current;
}
