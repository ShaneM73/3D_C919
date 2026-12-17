import * as THREE from 'three';
import { PLANE_LENGTH, L2, fuselageAt, skinPoint } from './fuselage.js';
import { makeHinged, setHinge } from './control-surfaces.js';

// ---------------------------------------------------------------------------
// Landing gear as a mechanism.
//
// Each leg is a rigid body on a trunnion. Everything else is solved from the
// leg angle every frame, the way the real linkage constrains it:
//   · the folding side / drag brace is a two-bar linkage between a fixed lug
//     and a lug on the leg (circle–circle intersection gives the knee);
//   · the retraction actuator is a cylinder and ram stretched between its two
//     pins, so it visibly strokes;
//   · the torque links are a second two-bar linkage across the shock strut,
//     so they scissor when the oleo extends as the weight comes off;
//   · the bay doors run their own sequence — open, leg travels, close again.
//
// Arrangement as on the C919 and other single-aisle twins: a twin-wheel nose
// leg that retracts forward and two twin-wheel main legs that swing inboard,
// laying the wheels flat in the belly either side of the keel. Dimensions of
// the linkage itself are representative.
// ---------------------------------------------------------------------------

const Y_AXIS = new THREE.Vector3(0, 1, 0);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const ramp = (p, a, b) => clamp01((p - a) / (b - a));
const ease = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

export const GEAR = {
  noseX: 14.17,
  mainX: 0.7,
  mainZ: 3.81,
  noseAxleY: 0.38,
  mainAxleY: 0.585,
  noseTrunnionY: 2.55,
  mainTrunnionY: 3.28,
  noseStow: THREE.MathUtils.degToRad(88),
  mainStow: THREE.MathUtils.degToRad(74),
  oleoTravel: 0.22,
  noseWell: { x0: 14.0, split: 14.74, x1: 16.82, half: 0.43 },
  mainWell: { x0: 0.05, x1: 1.35, zIn: 0.7, yTop: 2.62 },
};

function mesh(geo, mat, cast = true) {
  const o = new THREE.Mesh(geo, mat);
  o.castShadow = cast;
  o.receiveShadow = cast;
  return o;
}

// a unit-length cylinder that is re-stretched between two points each frame
function link(parent, mat, r0, r1 = r0, seg = 12) {
  const o = mesh(new THREE.CylinderGeometry(r1, r0, 1, seg), mat);
  parent.add(o);
  return o;
}
const tmpDir = new THREE.Vector3();
function span(o, a, b) {
  tmpDir.subVectors(b, a);
  const len = Math.max(tmpDir.length(), 1e-4);
  o.position.copy(a).addScaledVector(tmpDir, 0.5);
  o.quaternion.setFromUnitVectors(Y_AXIS, tmpDir.multiplyScalar(1 / len));
  o.scale.y = len;
}
function rod(parent, mat, a, b, r0, r1 = r0, seg = 12) {
  const o = link(parent, mat, r0, r1, seg);
  span(o, a, b);
  return o;
}
function ball(parent, mat, p, r) {
  const o = mesh(new THREE.SphereGeometry(r, 14, 10), mat);
  o.position.copy(p);
  parent.add(o);
  return o;
}

// knee of a two-bar linkage from a to b; `hint` chooses the side it folds to
const kU = new THREE.Vector3();
const kN = new THREE.Vector3();
function knee(a, b, l1, l2, hint, out) {
  kU.subVectors(b, a);
  const d = Math.min(Math.max(kU.length(), Math.abs(l1 - l2) + 1e-4), l1 + l2 - 1e-4);
  kU.normalize();
  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  kN.copy(hint).addScaledVector(kU, -hint.dot(kU)).normalize();
  return out.copy(a).addScaledVector(kU, x).addScaledVector(kN, h);
}

// tyre, rim and hub with the axle along local Z
function wheel(parent, m, p, { ringR, tubeR, hubR, hubW, widthScale = 1 }) {
  const g = new THREE.Group();
  g.position.copy(p);
  const tire = mesh(new THREE.TorusGeometry(ringR, tubeR, 18, 48), m.rubber);
  tire.scale.z = widthScale;
  g.add(tire);
  for (const [r, w, mat, seg] of [
    [hubR, hubW, m.hub, 32],
    [hubR * 0.62, hubW + 0.045, m.strut, 28],
    [hubR * 0.22, hubW + 0.085, m.chrome, 20],
  ]) {
    const c = mesh(new THREE.CylinderGeometry(r, r, w, seg), mat);
    c.rotation.x = Math.PI / 2;
    g.add(c);
  }
  parent.add(g);
  return g;
}

// 46 × 17R20-class main tyres (~1.17 m), 30 × 8.8R15-class nose tyres (~0.76 m)
const MAIN_TYRE = { ringR: 0.435, tubeR: 0.15, hubR: 0.3, hubW: 0.3, widthScale: 1.42 };
const NOSE_TYRE = { ringR: 0.25, tubeR: 0.13, hubR: 0.15, hubW: 0.17 };
const MAIN_WHEEL_DZ = 0.4635; // wheels 0.927 m apart

// a skin patch as a (rows × cols) grid of points
function patchGeometry(rows, uvs = null) {
  const pos = [];
  const uv = [];
  const idx = [];
  const cols = rows[0].length;
  rows.forEach((row, i) =>
    row.forEach((p, j) => {
      pos.push(p.x, p.y, p.z);
      if (uvs) uv.push(uvs[i][j][0], uvs[i][j][1]);
      else uv.push(j / (cols - 1), i / (rows.length - 1));
    })
  );
  for (let i = 0; i < rows.length - 1; i++) {
    for (let j = 0; j < cols - 1; j++) {
      const a = i * cols + j;
      idx.push(a, a + cols, a + 1, a + 1, a + cols, a + cols + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// which way a door must turn so that `free` (a point on its free edge) moves along `want`
function openSign(pivot, free, want) {
  const h = pivot.userData.hinge;
  const rel = free.clone().sub(h.origin);
  const moved = rel.clone().applyAxisAngle(h.axis, 0.4).sub(rel);
  return moved.dot(want) >= 0 ? 1 : -1;
}

// ---------------------------------------------------------------------------
// Main leg (side = +1 starboard, −1 port)
// ---------------------------------------------------------------------------

function buildMainLeg(m, side) {
  const T = V(GEAR.mainX, GEAR.mainTrunnionY, side * GEAR.mainZ);
  const L = T.y - GEAR.mainAxleY;
  const root = new THREE.Group();
  root.name = `main-gear-${side > 0 ? 'starboard' : 'port'}`;
  const leg = new THREE.Group();
  leg.name = 'leg';
  leg.position.copy(T);
  root.add(leg);

  // trunnion cross-tube and the shock-strut cylinder
  rod(leg, m.strut, V(-0.36, 0, 0), V(0.36, 0, 0), 0.085, 0.085, 14);
  rod(leg, m.strut, V(0, 0.04, 0), V(0, -1.5, 0), 0.142, 0.142, 18);
  rod(leg, m.metal, V(0, -1.45, 0), V(0, -1.54, 0), 0.156, 0.156, 18);
  rod(leg, m.strut, V(-0.3, 0, 0), V(0, -0.62, 0), 0.05);
  rod(leg, m.strut, V(0.3, 0, 0), V(0, -0.62, 0), 0.05);

  // sliding member: chrome piston, axle, wheels and brakes
  const lower = new THREE.Group();
  lower.name = 'sliding-member';
  leg.add(lower);
  rod(lower, m.chrome, V(0, -1.12, 0), V(0, -L + 0.05, 0), 0.092, 0.092, 18);
  rod(lower, m.strut, V(0, -L + 0.2, 0), V(0, -L - 0.11, 0), 0.128, 0.128, 16);
  rod(lower, m.strut, V(0, -L, -0.64), V(0, -L, 0.64), 0.068, 0.068, 14);
  for (const dz of [-MAIN_WHEEL_DZ, MAIN_WHEEL_DZ]) {
    wheel(lower, m, V(0, -L, dz), MAIN_TYRE);
    const brake = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.13, 24), m.metal);
    brake.rotation.x = Math.PI / 2;
    brake.position.set(0, -L, dz - Math.sign(dz) * 0.2);
    lower.add(brake);
    // brake rod back to the strut
    rod(lower, m.strut, V(-0.02, -L + 0.19, dz - Math.sign(dz) * 0.2), V(-0.08, -L + 0.26, 0), 0.018);
  }

  // torque links behind the strut
  const tqUpper = V(-0.17, -1.4, 0);
  const tqLower = V(-0.14, -L + 0.36, 0);
  const torque = [-0.075, 0.075].map((dz) => ({
    dz,
    up: link(leg, m.strut, 0.03),
    lo: link(leg, m.strut, 0.03),
  }));
  const tqPin = link(leg, m.metal, 0.022);

  // door carried on the outboard face of the leg; it closes the channel under
  // the wing root when the leg is stowed
  const door = mesh(new THREE.BoxGeometry(0.6, 1.98, 0.035), m.gearDoor);
  door.position.set(0, -1.31, side * 0.24);
  leg.add(door);
  for (const y of [-0.55, -1.25, -1.95]) rod(leg, m.strut, V(0, y, 0), V(0, y, side * 0.225), 0.024);

  // fixed lugs on the airframe and their partners on the leg
  const braceAnchor = T.clone().add(V(0.07, -0.1, -side * 1.3));
  const braceLug = V(0.07, -1.3, -side * 0.1);
  const actAnchor = T.clone().add(V(-0.3, 0.03, -side * 0.92));
  const actLug = V(-0.26, -0.55, -side * 0.09);
  rod(leg, m.strut, V(0, -1.3, 0), braceLug.clone().add(V(0.05, 0, 0)), 0.04);
  rod(leg, m.strut, V(0, -0.55, 0), actLug.clone().add(V(-0.04, 0, 0)), 0.034);
  const brace = {
    up: link(root, m.strut, 0.054),
    lo: link(root, m.strut, 0.047),
    knee: ball(root, m.metal, V(0, 0, 0), 0.07),
    lock: link(root, m.metal, 0.022),
  };
  ball(root, m.metal, braceAnchor, 0.075);
  ball(root, m.metal, actAnchor, 0.065);
  const actuator = { body: link(root, m.strut, 0.062, 0.062, 14), ram: link(root, m.chrome, 0.03) };

  // channel under the wing root: two fixed lips either side of the stowed leg
  const slope = Math.PI / 2 - GEAR.mainStow;
  const axis = V(0, -Math.sin(slope), -side * Math.cos(slope));
  for (const dx of [-0.41, 0.41]) {
    const lip = mesh(new THREE.SphereGeometry(1, 20, 12), m.fairing);
    lip.scale.set(0.115, 0.27, 1.02);
    lip.rotation.x = side * slope;
    lip.position.copy(T).addScaledVector(axis, 0.95).add(V(dx, -0.03, 0));
    root.add(lip);
  }

  const kneePt = new THREE.Vector3();
  const pA = new THREE.Vector3();
  const pB = new THREE.Vector3();
  const braceHint = V(0, 0.25, side);
  const tqHint = V(-1, 0, 0);

  function set(theta, ext) {
    leg.rotation.x = side * theta;
    lower.position.y = -ext;
    for (const t of torque) {
      pA.copy(tqUpper).setZ(t.dz);
      pB.copy(tqLower).setZ(t.dz);
      pB.y -= ext;
      knee(pA, pB, 0.5, 0.5, tqHint, kneePt);
      span(t.up, pA, kneePt);
      span(t.lo, kneePt, pB);
    }
    pA.copy(kneePt).setZ(-0.11);
    pB.copy(kneePt).setZ(0.11);
    span(tqPin, pA, pB);

    leg.updateMatrix();
    // side brace: over-centre and nearly straight when down, folded when stowed
    pB.copy(braceLug).applyMatrix4(leg.matrix);
    knee(braceAnchor, pB, 0.9, 0.9, braceHint, kneePt);
    span(brace.up, braceAnchor, kneePt);
    span(brace.lo, kneePt, pB);
    brace.knee.position.copy(kneePt);
    pA.set(0.07, -0.42, 0).applyMatrix4(leg.matrix);
    span(brace.lock, kneePt, pA);
    // retraction actuator strokes between its two pins
    pB.copy(actLug).applyMatrix4(leg.matrix);
    tmpDir.subVectors(pB, actAnchor);
    const len = tmpDir.length();
    pA.copy(actAnchor).addScaledVector(tmpDir, Math.min(0.46, len * 0.8) / len);
    span(actuator.body, actAnchor, pA);
    pA.copy(actAnchor).addScaledVector(tmpDir, 0.15 / len);
    span(actuator.ram, pA, pB);
  }

  return { root, set, kind: 'main', side };
}

// bay opening in the belly fairing for one main leg: dark well + keel-hinged door
function buildMainBay(m, side, fairingPoint, fairingAngleAt) {
  const { x0, x1, zIn, yTop } = GEAR.mainWell;
  const group = new THREE.Group();
  group.name = `main-gear-bay-${side > 0 ? 'starboard' : 'port'}`;
  const NX = 7;
  const NA = 14;
  const grid = (lift) => {
    const rows = [];
    for (let i = 0; i <= NX; i++) {
      const x = lerp(x0, x1, i / NX);
      const a0 = fairingAngleAt(x, { z: zIn });
      const a1 = fairingAngleAt(x, { y: yTop });
      const row = [];
      for (let j = 0; j <= NA; j++) row.push(fairingPoint(x, lerp(a0, a1, j / NA), side, lift));
      rows.push(row);
    }
    return rows;
  };
  const well = mesh(patchGeometry(grid(0.004)), m.gearWell, false);
  group.add(well);
  const rows = grid(0.016);
  const door = mesh(patchGeometry(rows), m.gearDoor);
  const pivot = makeHinged(door, rows[0][0].clone(), rows[NX][0].clone());
  pivot.name = 'main-gear-door';
  group.add(pivot);
  const sign = openSign(pivot, rows[3][5], V(0, -1, 0));
  // hinge fittings and the door actuator
  const mid = rows[3][0].clone();
  const lug = mid.clone().add(V(0, 0.22, side * 0.12));
  ball(group, m.metal, lug, 0.05);
  const ram = link(group, m.chrome, 0.022);
  const doorLug = rows[3][4].clone().sub(pivot.userData.hinge.origin);
  const p = new THREE.Vector3();
  function set(open) {
    setHinge(pivot, sign * open * THREE.MathUtils.degToRad(80));
    ram.visible = open > 0.02;
    p.copy(doorLug).applyQuaternion(pivot.quaternion).add(pivot.position);
    span(ram, lug, p);
  }
  return { group, set };
}

// ---------------------------------------------------------------------------
// Nose leg
// ---------------------------------------------------------------------------

function buildNoseLeg(m) {
  const T = V(GEAR.noseX, GEAR.noseTrunnionY, 0);
  const L = T.y - GEAR.noseAxleY;
  const root = new THREE.Group();
  root.name = 'nose-gear';
  const leg = new THREE.Group();
  leg.name = 'leg';
  leg.position.copy(T);
  root.add(leg);

  rod(leg, m.strut, V(0, 0, -0.3), V(0, 0, 0.3), 0.07, 0.07, 14);
  rod(leg, m.strut, V(0, 0.03, 0), V(0, -1.22, 0), 0.1, 0.1, 16);
  rod(leg, m.strut, V(0, 0, -0.26), V(0, -0.5, 0), 0.04);
  rod(leg, m.strut, V(0, 0, 0.26), V(0, -0.5, 0), 0.04);
  // steering collar with its two actuators
  rod(leg, m.strut, V(0, -1.05, 0), V(0, -1.25, 0), 0.135, 0.135, 20);
  for (const dz of [-0.16, 0.16]) rod(leg, m.metal, V(-0.1, -1.15, dz * 0.4), V(-0.16, -1.15, dz * 1.5), 0.04);
  // taxi and take-off lights
  for (const [dy, r] of [
    [-0.72, 0.085],
    [-0.93, 0.07],
  ]) {
    const housing = mesh(new THREE.CylinderGeometry(r, r, 0.1, 20), m.strut);
    housing.rotation.z = Math.PI / 2;
    housing.position.set(0.13, dy, 0);
    leg.add(housing);
    const lamp = mesh(new THREE.CircleGeometry(r * 0.8, 20), m.taxiLight || m.chrome, false);
    lamp.rotation.y = Math.PI / 2;
    lamp.position.set(0.183, dy, 0);
    leg.add(lamp);
  }

  const lower = new THREE.Group();
  lower.name = 'sliding-member';
  leg.add(lower);
  rod(lower, m.chrome, V(0, -0.95, 0), V(0, -L + 0.04, 0), 0.064, 0.064, 16);
  rod(lower, m.strut, V(0, -L + 0.13, 0), V(0, -L - 0.07, 0), 0.085, 0.085, 14);
  rod(lower, m.metal, V(0, -L, -0.33), V(0, -L, 0.33), 0.046, 0.046, 14);
  for (const dz of [-0.25, 0.25]) wheel(lower, m, V(0, -L, dz), NOSE_TYRE);

  // torque links ahead of the strut
  const tqUpper = V(0.13, -1.2, 0);
  const tqLower = V(0.1, -L + 0.26, 0);
  const torque = [-0.07, 0.07].map((dz) => ({ dz, up: link(leg, m.strut, 0.024), lo: link(leg, m.strut, 0.024) }));

  // folding drag brace ahead of the leg, retraction actuator behind it — both
  // live in the bay, above the door line
  const braceAnchor = T.clone().add(V(0.95, 0.02, 0));
  const braceLug = V(0.07, -0.42, 0);
  const actAnchor = T.clone().add(V(-0.62, 0.1, 0.12));
  const actLug = V(-0.1, -0.36, 0.12);
  const braces = [-0.13, 0.13].map((dz) => ({
    dz,
    up: link(root, m.strut, 0.036),
    lo: link(root, m.strut, 0.032),
  }));
  const kneePin = link(root, m.metal, 0.03);
  const actuator = { body: link(root, m.strut, 0.05, 0.05, 14), ram: link(root, m.chrome, 0.024) };
  ball(root, m.metal, actAnchor, 0.05);

  const kneePt = new THREE.Vector3();
  const pA = new THREE.Vector3();
  const pB = new THREE.Vector3();
  const braceHint = V(0, 1, 0);
  const tqHint = V(1, 0, 0);

  function set(theta, ext) {
    leg.rotation.z = theta;
    lower.position.y = -ext;
    for (const t of torque) {
      pA.copy(tqUpper).setZ(t.dz);
      pB.copy(tqLower).setZ(t.dz);
      pB.y -= ext;
      knee(pA, pB, 0.5, 0.5, tqHint, kneePt);
      span(t.up, pA, kneePt);
      span(t.lo, kneePt, pB);
    }
    leg.updateMatrix();
    for (const b of braces) {
      pA.copy(braceAnchor).setZ(b.dz * 1.6);
      pB.copy(braceLug).setZ(b.dz * 0.5).applyMatrix4(leg.matrix);
      knee(pA, pB, 0.535, 0.535, braceHint, kneePt);
      span(b.up, pA, kneePt);
      span(b.lo, kneePt, pB);
    }
    pA.copy(kneePt).setZ(-0.17);
    pB.copy(kneePt).setZ(0.17);
    span(kneePin, pA, pB);
    pB.copy(actLug).applyMatrix4(leg.matrix);
    tmpDir.subVectors(pB, actAnchor);
    const len = tmpDir.length();
    pA.copy(actAnchor).addScaledVector(tmpDir, Math.min(0.4, len * 0.8) / len);
    span(actuator.body, actAnchor, pA);
    pA.copy(actAnchor).addScaledVector(tmpDir, 0.12 / len);
    span(actuator.ram, pA, pB);
  }

  return { root, set, kind: 'nose', side: 0 };
}

// nose bay: dark well in the belly, two aft doors (linked to the leg, open
// while it is down) and two forward doors (close again after the leg has passed)
function buildNoseBay(m) {
  const { x0, split, x1, half } = GEAR.noseWell;
  const group = new THREE.Group();
  group.name = 'nose-gear-bay';
  const edgeFrac = (x) => 1 - Math.asin(Math.min(0.99, half / fuselageAt(x).rz)) / Math.PI;
  const NF = 5;
  const grid = (xa, xb, side, lift, nx) => {
    const rows = [];
    const uvs = [];
    for (let i = 0; i <= nx; i++) {
      const x = lerp(xa, xb, i / nx);
      const f0 = edgeFrac(x);
      const row = [];
      const uvRow = [];
      for (let j = 0; j <= NF; j++) {
        const f = lerp(f0, 1, j / NF);
        row.push(new THREE.Vector3(...skinPoint(x, f, side, -lift)));
        uvRow.push([(x + L2) / PLANE_LENGTH, 0.5 - (side * f) / 2]);
      }
      rows.push(row);
      uvs.push(uvRow);
    }
    return { rows, uvs };
  };
  const doors = [];
  for (const side of [-1, 1]) {
    const well = grid(x0, x1, side, 0.004, 14);
    group.add(mesh(patchGeometry(well.rows), m.gearWell, false));
    for (const [xa, xb, kind] of [
      [x0 + 0.01, split - 0.012, 'aft'],
      [split + 0.012, x1 - 0.01, 'fwd'],
    ]) {
      const nx = kind === 'aft' ? 4 : 10;
      const g = grid(xa, xb, side, 0.015, nx);
      const door = mesh(patchGeometry(g.rows, g.uvs), m.gearDoorSkin);
      const pivot = makeHinged(door, g.rows[0][0].clone(), g.rows[nx][0].clone());
      pivot.name = `nose-gear-door-${kind}`;
      group.add(pivot);
      doors.push({ pivot, kind, sign: openSign(pivot, g.rows[Math.floor(nx / 2)][NF], V(0, -1, 0)) });
    }
  }
  function set(fwd, aft) {
    for (const d of doors) setHinge(d.pivot, d.sign * (d.kind === 'fwd' ? fwd : aft) * THREE.MathUtils.degToRad(86));
  }
  return { group, set };
}

// ---------------------------------------------------------------------------
// Assembly and sequencing
// ---------------------------------------------------------------------------

export function createLandingGear(m, { fairingPoint, fairingAngleAt }) {
  const nose = buildNoseLeg(m);
  const mains = [buildMainLeg(m, 1), buildMainLeg(m, -1)];
  const noseBay = buildNoseBay(m);
  const mainBays = [buildMainBay(m, 1, fairingPoint, fairingAngleAt), buildMainBay(m, -1, fairingPoint, fairingAngleAt)];
  const legs = [nose, ...mains];

  /**
   * p: 0 = down and locked … 1 = up and locked.
   *   0.00–0.18  bay doors open
   *   0.18–0.82  legs travel (the oleo is already extended once airborne)
   *   0.82–1.00  bay doors close
   * airborne: 0 on the ground … 1 with the weight off the wheels
   */
  function set(p, airborne = 0) {
    const travel = ease(ramp(p, 0.18, 0.82));
    const doors = ease(Math.min(ramp(p, 0, 0.18), 1 - ramp(p, 0.82, 1)));
    const ext = GEAR.oleoTravel * clamp01(airborne);
    nose.set(travel * GEAR.noseStow, ext * 0.8);
    for (const leg of mains) leg.set(travel * GEAR.mainStow, ext);
    // the aft nose doors are linked to the leg: open whenever it is not stowed
    noseBay.set(doors, 1 - ease(ramp(travel, 0.55, 0.96)));
    for (const bay of mainBays) bay.set(doors);
    api.phase = { travel, doors };
    return api.phase;
  }

  const api = { nose, mains, legs, noseBay, mainBays, set, phase: { travel: 0, doors: 0 } };
  return api;
}
