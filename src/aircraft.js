import * as THREE from 'three';
import { LIVERIES, CABIN_CONFIGS, DEFAULT_CABIN_CONFIG } from './data.js';
import {
  CABIN_FLOOR_Y,
  CABIN_AFT_X,
  DECK_BULKHEAD_X,
  createInteriorMaterials,
  buildCabinLayout,
  buildBulkhead,
} from './interior.js';
import { buildFlightDeck } from './flight-deck.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildSlabGeometry, buildOutlineGeometry, makeHinged, setHinge, approach } from './control-surfaces.js';
import { createLandingGear } from './landing-gear.js';
import {
  createFuselageTexture,
  createFinDecalTexture,
  createNacelleLabelTexture,
  createGlowTexture,
  createInteriorLinerTexture,
} from './textures.js';
import {
  PLANE_LENGTH,
  L2,
  BODY_TAIL_X,
  TAIL_START_X,
  NOSE_X0,
  FLOOR_Y,
  fuselageAt,
  fuselageTopAt,
  fuselageBottomAt,
  fuselageSideZAt,
} from './fuselage.js';

export { fuselageTopAt };

// ---------------------------------------------------------------------------
// Aircraft reference geometry (metres). X = nose(+)/tail(-), Y = up,
// Z = starboard(+) (see fuselage.js).
// Sources: COMAC C919 RSOI overall dimensions (2025) and public C919 data.
// ---------------------------------------------------------------------------

// Wing planform. Reference trapezoid published for the C919 (CHN-T1 paper,
// Acta Aeronautica et Astronautica Sinica 2018, Table 1): S = 126 m²,
// AR = 9.396, taper 0.246, quarter-chord sweep 24.97°. Gross area with the
// inboard trailing-edge extension is close to COMAC's 129.15 m². The wing
// proper spans ~33.6 m; the blended winglets take the total to 35.80 m.
const WING_TIP_Z = 17.9; // winglet tip (half of the 35.80 m span)
const WINGLET_Z = 16.62; // wing proper ends, blended winglet begins
const WING_KINK_Z = 6.35; // trailing-edge kink (yehudi) just outboard of the engine
const WING_LE_ROOT_X = 6.95; // leading edge on the centreline
const WING_LE_SWEEP = 0.532; // tan(28°) leading-edge sweep
const WING_TE_INBOARD_X = -0.32; // unswept inboard trailing edge
const WING_TIP_CHORD = 1.58;
const WING_DIHEDRAL = 0.0875; // tan(5°)
const WING_ROOT_Y = 2.98;

const STAB_TIP_Z = 6.3;
const FIN_ROOT_Y = 5.2;
const FIN_TIP_Y = 11.95;

// LEAP-1C integrated propulsion system: Nexcelle/Safran quote a 2.5 m nacelle
// diameter and 5.2 m nacelle length; COMAC ACAP gives the engine centreline
// 6.126 m outboard and 0.73 m nacelle ground clearance.
const NACELLE_R = 1.25;
const ENG_Y = 0.73 + NACELLE_R;
const ENG_Z = 6.13;
const ENG_FRONT_X = 7.37;
const FAN_FACE_X = 6.42;

const LIVERIES_BY_ID = Object.fromEntries(LIVERIES.map((l) => [l.id, l]));
const LIVERY_LOOK = {
  comac: {
    fin: '#078b78',
    winglet: '#0d8e84',
    nacelleAccent: '#0b6f98',
    fairing: '#e9eef0',
    finDecalTint: '#ffffff',
  },
  chinaEastern: {
    fin: '#eef2f3',
    winglet: '#1e4f94',
    nacelleAccent: '#1b4b8a',
    fairing: '#edf1f3',
    finDecalTint: '#ffffff',
  },
  brocade: {
    fin: '#0a2c42',
    winglet: '#184a61',
    nacelleAccent: '#bd8c50',
    fairing: '#0c4c60',
    finDecalTint: '#ffffff',
  },
};

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const Y_AXIS = new THREE.Vector3(0, 1, 0);
const tmpV1 = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();

// ---------------------------------------------------------------------------
// Small mesh helpers
// ---------------------------------------------------------------------------

function makeMesh(geometry, material, { cast = true, receive = true, noOcclude = false } = {}) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  if (noOcclude) mesh.userData.noOcclude = true;
  return mesh;
}

function rodBetween(a, b, radius, material, radialSegments = 12, radiusEnd = radius) {
  const dir = tmpV1.copy(b).sub(a);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radiusEnd, radius, len, radialSegments, 1, false);
  const mesh = makeMesh(geo, material);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(Y_AXIS, dir.clone().normalize());
  return mesh;
}

function addRod(parent, a, b, radius, material, radialSegments = 12) {
  const mesh = rodBetween(a, b, radius, material, radialSegments);
  parent.add(mesh);
  return mesh;
}

function latheAlongX(profile, material, segments = 56) {
  const pts = profile.map(([r, x]) => new THREE.Vector2(Math.max(r, 0.0001), x));
  const geo = new THREE.LatheGeometry(pts, segments);
  geo.rotateZ(-Math.PI / 2);
  const mesh = makeMesh(geo, material);
  return mesh;
}

// ---------------------------------------------------------------------------
// Fuselage
// ---------------------------------------------------------------------------

// Wing-body fairing: a shallow, flat-bottomed belly blister that hugs the
// fuselage. COMAC's ACAP lists 1.54 m lower-fuselage ground clearance against
// ~1.98 m for the circular fuselage itself, i.e. the fairing hangs ~0.44 m
// below the belly; it widens only slightly past the fuselage at the wing root.
const FAIRING_X_FRONT = 7.6;
const FAIRING_X_REAR = -4.35;
const FAIRING_YC = 2.78;
const FAIRING_N = 2 / 3.2; // superellipse: flat bottom, rounded chines

function fairingSection(x) {
  const s = clamp((FAIRING_X_FRONT - x) / (FAIRING_X_FRONT - FAIRING_X_REAR));
  // blunt nose, long tapering tail
  const u = s < 0.3 ? 1 - s / 0.3 : (s - 0.3) / 0.7;
  const e = s < 0.3 ? 2.4 : 1.9;
  const f = Math.pow(Math.max(0, 1 - Math.pow(u, e)), 1 / e);
  return {
    halfW: lerp(1.25, 2.12, f),
    depth: lerp(0.68, 1.24, f), // below the centre line
    rise: lerp(0.42, 1.02, f), // above it (hidden inside the body)
  };
}

// point on the fairing's lower surface; a runs from the keel line (0) round the
// chine to the widest point (π/2)
function fairingPoint(x, a, side = 1, lift = 0) {
  const sec = fairingSection(x);
  return new THREE.Vector3(
    x,
    FAIRING_YC - Math.pow(Math.cos(a), FAIRING_N) * (sec.depth + lift),
    side * Math.pow(Math.sin(a), FAIRING_N) * (sec.halfW + lift)
  );
}

function fairingAngleAt(x, { y, z }) {
  const sec = fairingSection(x);
  if (z !== undefined) return Math.asin(Math.pow(clamp(Math.abs(z) / sec.halfW), 1 / FAIRING_N));
  return Math.acos(Math.pow(clamp((FAIRING_YC - y) / sec.depth), 1 / FAIRING_N));
}

function buildFairingGeometry() {
  const N = 48;
  const SEG = 48;
  const positions = [];
  const indices = [];
  for (let i = 0; i <= N; i++) {
    const x = lerp(FAIRING_X_FRONT, FAIRING_X_REAR, i / N);
    const { halfW, depth, rise } = fairingSection(x);
    for (let j = 0; j <= SEG; j++) {
      const a = (j / SEG) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const zz = Math.sign(ca) * Math.pow(Math.abs(ca), FAIRING_N) * halfW;
      const yy = sa < 0 ? -Math.pow(-sa, FAIRING_N) * depth : Math.pow(sa, 0.9) * rise;
      positions.push(x, FAIRING_YC + yy, zz);
    }
  }
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < SEG; j++) {
      const a = i * (SEG + 1) + j;
      const b = a + SEG + 1;
      indices.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildFuselageGeometry(xStart = BODY_TAIL_X, xEnd = L2, N = 64, inset = 0) {
  const SEG = 72;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= N; i++) {
    const s = i / N;
    const x = lerp(xStart, xEnd, 0.5 - 0.5 * Math.cos(Math.PI * s));
    const p = fuselageAt(x);
    for (let j = 0; j <= SEG; j++) {
      const alpha = -Math.PI + (2 * Math.PI * j) / SEG;
      positions.push(x, p.cy + (p.ry - inset) * Math.cos(alpha), (p.rz - inset) * Math.sin(alpha));
      uvs.push((x + L2) / PLANE_LENGTH, 1 - (alpha + Math.PI) / (2 * Math.PI));
    }
  }
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < SEG; j++) {
      const a = i * (SEG + 1) + j;
      const b = (i + 1) * (SEG + 1) + j;
      const c = a + 1;
      const d = b + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// ---------------------------------------------------------------------------
// Aerofoil loft family (wings, stabilisers, fin)
// ---------------------------------------------------------------------------

function nacaHalfThickness(c, t) {
  return (
    5 *
    t *
    (0.2969 * Math.sqrt(c) -
      0.126 * c -
      0.3516 * c * c +
      0.2843 * c * c * c -
      0.1036 * c * c * c * c)
  );
}

function nacaCamber(c, m, p = 0.4) {
  if (m === 0) return 0;
  if (c < p) return (m / (p * p)) * (2 * p * c - c * c);
  return (m / ((1 - p) * (1 - p))) * (1 - 2 * p + 2 * p * c - c * c);
}

const AIRFOIL_M = 13;
const AIRFOIL_CS = (() => {
  const up = [];
  for (let j = 0; j < AIRFOIL_M; j++) up.push((1 - Math.cos((Math.PI * j) / (AIRFOIL_M - 1))) / 2);
  const ring = [...up];
  for (let j = AIRFOIL_M - 2; j >= 1; j--) ring.push(up[j]);
  return ring;
})();

function buildSpanAirfoilGeometry({
  z0,
  z1,
  steps,
  evaluate,
  closeStart = true,
  closeEnd = true,
}) {
  const M = AIRFOIL_CS.length;
  const positions = [];
  const uvs = [];
  const indices = [];
  const sections = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const z = lerp(z0, z1, t);
    const st = evaluate(z, t);
    sections.push(st);
    const cCount = AIRFOIL_CS.length;
    // Sections may override their spanwise station (winglets are laid out
    // along an arc) and roll about the chord line by the local cant angle so
    // that thickness stays normal to the surface.
    const zs = st.z ?? z;
    const cant = st.cant || 0;
    const cc = Math.cos(cant);
    const sc = Math.sin(cant);
    for (let j = 0; j < cCount; j++) {
      const ringIdx = j < AIRFOIL_M ? j : cCount - j;
      const c = AIRFOIL_CS[ringIdx];
      const lowerSide = j >= AIRFOIL_M;
      const yc = nacaCamber(c, st.camber, st.camberPos);
      const yt = nacaHalfThickness(c, st.thickness);
      let dx = -(c - 0.25) * st.chord;
      let dy = (lowerSide ? yc - yt : yc + yt) * st.chord;
      const phi = THREE.MathUtils.degToRad(st.twist);
      const cs = Math.cos(phi);
      const sn = Math.sin(phi);
      const rx = dx * cs - dy * sn;
      const ry = dx * sn + dy * cs;
      const x = st.le + (st.xShift || 0) - 0.25 * st.chord + rx;
      positions.push(x, st.y + ry * cc, zs - ry * sc);
      uvs.push(c, t);
    }
  }
  const ringLen = AIRFOIL_CS.length;
  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < ringLen; j++) {
      // ring wraps from last vertex back to ring 0
      const jn = (j + 1) % ringLen;
      const a = i * M + j;
      const c = i * M + jn;
      const b = (i + 1) * M + j;
      const d = (i + 1) * M + jn;
      indices.push(a, c, b, b, c, d);
    }
  }
  const addCap = (sectionIndex, reverse) => {
    const sec = sections[sectionIndex];
    const base = sectionIndex * M;
    const centerIndex = positions.length / 3;
    positions.push(
      sec.le - 0.5 * sec.chord + (sec.xShift || 0),
      sec.y,
      sec.z ?? lerp(z0, z1, sectionIndex / steps)
    );
    uvs.push(0.5, sectionIndex === 0 ? 0 : 1);
    for (let j = 0; j < M; j++) {
      const a = base + j;
      const b = base + ((j + 1) % M);
      if (reverse) indices.push(centerIndex, b, a);
      else indices.push(centerIndex, a, b);
    }
  };
  if (closeStart) addCap(0, true);
  if (closeEnd) addCap(steps, false);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return { geometry: geo, sections };
}

const WING_DIHEDRAL_ANGLE = Math.atan(WING_DIHEDRAL);
const WING_TIP_LE_X = WING_LE_ROOT_X - WING_LE_SWEEP * WINGLET_Z;
const WING_TIP_TE_X = WING_TIP_LE_X - WING_TIP_CHORD;

// Cranked planform: straight 28° leading edge, unswept inboard trailing edge
// out to the kink, then a ~17° outboard trailing edge to the winglet root.
function wingTrailingEdgeX(z) {
  if (z <= WING_KINK_Z) return WING_TE_INBOARD_X;
  const t = clamp((z - WING_KINK_Z) / (WINGLET_Z - WING_KINK_Z));
  return lerp(WING_TE_INBOARD_X, WING_TIP_TE_X, t);
}

function evalWing(z) {
  const q = clamp(z / WINGLET_Z);
  const le = WING_LE_ROOT_X - WING_LE_SWEEP * z;
  const te = wingTrailingEdgeX(z);
  // supercritical sections: thick inboard box, thinner outboard panel
  const thickness =
    z <= WING_KINK_Z
      ? lerp(0.148, 0.118, z / WING_KINK_Z)
      : lerp(0.118, 0.101, (z - WING_KINK_Z) / (WINGLET_Z - WING_KINK_Z));
  return {
    le,
    te,
    chord: le - te,
    y: WING_ROOT_Y + WING_DIHEDRAL * z,
    xShift: 0,
    cant: WING_DIHEDRAL_ANGLE,
    thickness,
    camber: lerp(0.021, 0.014, q),
    camberPos: 0.62,
    twist: lerp(3.0, -1.4, q),
  };
}

// Blended winglet: a circular-arc blend out of the 5° dihedral plane into a
// short sail canted ~55° above horizontal. Its arc radius and sail length are
// solved so the tip lands at the 35.80 m span and ~5.5 m tip ground clearance
// given in COMAC's airport-planning data.
const WINGLET_SAIL_ANGLE = THREE.MathUtils.degToRad(55);
const WINGLET_TIP_Y = 5.47;
const WINGLET = (() => {
  const g = WING_DIHEDRAL_ANGLE;
  const p = WINGLET_SAIL_ANGLE;
  const dz = WING_TIP_Z - WINGLET_Z;
  const dy = WINGLET_TIP_Y - (WING_ROOT_Y + WING_DIHEDRAL * WINGLET_Z);
  const a1 = Math.sin(p) - Math.sin(g);
  const b1 = Math.cos(p);
  const a2 = Math.cos(g) - Math.cos(p);
  const b2 = Math.sin(p);
  const det = a1 * b2 - b1 * a2;
  const radius = (dz * b2 - b1 * dy) / det;
  const sail = (a1 * dy - a2 * dz) / det;
  const arc = radius * (p - g);
  return { radius, sail, arc, length: arc + sail };
})();

function evalWinglet(t) {
  const s = t * WINGLET.length;
  const g = WING_DIHEDRAL_ANGLE;
  const y0 = WING_ROOT_Y + WING_DIHEDRAL * WINGLET_Z;
  let z;
  let y;
  let cant;
  if (s <= WINGLET.arc) {
    cant = g + s / WINGLET.radius;
    z = WINGLET_Z + WINGLET.radius * (Math.sin(cant) - Math.sin(g));
    y = y0 + WINGLET.radius * (Math.cos(g) - Math.cos(cant));
  } else {
    const l = s - WINGLET.arc;
    cant = WINGLET_SAIL_ANGLE;
    z = WINGLET_Z + WINGLET.radius * (Math.sin(cant) - Math.sin(g)) + l * Math.cos(cant);
    y = y0 + WINGLET.radius * (Math.cos(g) - Math.cos(cant)) + l * Math.sin(cant);
  }
  const k = s / WINGLET.length;
  // leading edge sweeps progressively further aft (≈42° on the sail)
  const le = WING_TIP_LE_X - WING_LE_SWEEP * s - 0.24 * s * s;
  // chord tapers slowly at first so the trailing edge keeps sweeping aft
  const chord = WING_TIP_CHORD - 1.1 * Math.pow(k, 1.6);
  return {
    z,
    le,
    te: le - chord,
    chord,
    y,
    xShift: 0,
    cant,
    thickness: lerp(0.101, 0.082, k),
    camber: lerp(0.014, 0.004, k),
    camberPos: lerp(0.62, 0.5, k),
    twist: lerp(-1.4, -2.6, k),
  };
}

function wingPoint(z, c, upper = true, offset = 0.035) {
  const st = evalWing(z);
  const yc = nacaCamber(c, st.camber);
  const yt = nacaHalfThickness(c, st.thickness);
  let dx = -(c - 0.25) * st.chord;
  let dy = (upper ? yc + yt : yc - yt) * st.chord;
  const phi = THREE.MathUtils.degToRad(st.twist);
  const cs = Math.cos(phi);
  const sn = Math.sin(phi);
  const rx = dx * cs - dy * sn;
  const ry = dx * sn + dy * cs;
  return new THREE.Vector3(
    st.le + st.xShift - 0.25 * st.chord + rx,
    st.y + ry + (upper ? offset : -offset),
    z
  );
}

function evalStab(z) {
  const q = clamp(z / STAB_TIP_Z);
  // ~29° leading-edge sweep, as on comparable A320-class tailplanes
  const le = lerp(-14.02, -17.08, q);
  const te = lerp(-17.78, -18.5, q);
  return {
    le,
    te,
    chord: le - te,
    y: 5.05 + 0.072 * z,
    xShift: 0,
    thickness: lerp(0.1, 0.085, q),
    camber: 0,
    twist: 0,
  };
}

function finAt(t) {
  const y = lerp(FIN_ROOT_Y, FIN_TIP_Y, t);
  const le = lerp(-9.95, -14.15, t);
  const te = lerp(-16.55, -17.4, t);
  return {
    y,
    le,
    te,
    chord: le - te,
    thickness: lerp(0.108, 0.084, t),
  };
}

function finSurfacePoint(t, c, side, extra = 0.025) {
  const st = finAt(t);
  const yt = nacaHalfThickness(Math.abs(c), st.thickness);
  return new THREE.Vector3(
    st.le - c * st.chord,
    st.y,
    side * (yt * st.chord + extra)
  );
}

function buildFinGeometry() {
  const steps = 28;
  const M = AIRFOIL_M;
  const ringLen = AIRFOIL_CS.length;
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const st = finAt(t);
    for (let j = 0; j < ringLen; j++) {
      const ringIdx = j < M ? j : ringLen - j;
      const c = AIRFOIL_CS[ringIdx];
      const lower = j >= M;
      const yt = nacaHalfThickness(c, st.thickness);
      positions.push(st.le - c * st.chord, st.y, (lower ? -1 : 1) * yt * st.chord);
      uvs.push(c, t);
    }
  }
  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < ringLen; j++) {
      const jn = (j + 1) % ringLen;
      const a = i * ringLen + j;
      const b = (i + 1) * ringLen + j;
      const c = i * ringLen + jn;
      const d = (i + 1) * ringLen + jn;
      indices.push(a, b, c, b, d, c);
    }
  }
  // top cap
  const topSt = finAt(1);
  const centerIdx = positions.length / 3;
  positions.push(topSt.le - 0.5 * topSt.chord, topSt.y, 0);
  uvs.push(0.5, 1);
  const base = steps * ringLen;
  for (let j = 0; j < ringLen; j++) {
    indices.push(centerIdx, base + ((j + 1) % ringLen), base + j);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildFinDecalGeometry(side, c0 = 0.052, c1 = 0.948, t0 = 0.035, t1 = 0.972) {
  const ts = [];
  const cs = [];
  for (let i = 0; i <= 26; i++) ts.push(lerp(t0, t1, i / 26));
  for (let j = 0; j <= 18; j++) cs.push(lerp(c0, c1, j / 18));
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let i = 0; i < ts.length; i++) {
    for (let j = 0; j < cs.length; j++) {
      const p = finSurfacePoint(ts[i], cs[j], side, 0.03);
      positions.push(p.x, p.y, p.z);
      const u = side > 0 ? 1 - cs[j] : cs[j];
      uvs.push(u, ts[i]);
    }
  }
  const row = cs.length;
  for (let i = 0; i < ts.length - 1; i++) {
    for (let j = 0; j < row - 1; j++) {
      const a = i * row + j;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// ---------------------------------------------------------------------------
// Materials
// ---------------------------------------------------------------------------

function buildMaterials(anisotropy) {
  const fuselageTextures = {};
  const finDecalTextures = {};
  for (const livery of LIVERIES) {
    fuselageTextures[livery.id] = createFuselageTexture(livery.id, anisotropy);
    finDecalTextures[livery.id] = createFinDecalTexture(livery.id, anisotropy);
  }
  const nacelleLabelTexture = createNacelleLabelTexture(anisotropy);
  const glowTexture = createGlowTexture();

  const look = LIVERY_LOOK.comac;
  const m = {};
  m.fuselageTextures = fuselageTextures;
  m.finDecalTextures = finDecalTextures;
  m.nacelleLabelTexture = nacelleLabelTexture;
  m.glowTexture = glowTexture;

  m.body = new THREE.MeshPhysicalMaterial({
    map: fuselageTextures.comac,
    color: 0xffffff,
    roughness: 0.27,
    metalness: 0.06,
    clearcoat: 0.82,
    clearcoatRoughness: 0.2,
    envMapIntensity: 0.95,
  });
  // Separate shells for the radome / centre fuselage / tail cone so the
  // exploded view can pull them apart while all three share the same livery map.
  m.bodyNose = m.body.clone();
  m.bodyTail = m.body.clone();
  m.fairing = new THREE.MeshPhysicalMaterial({
    color: look.fairing,
    roughness: 0.32,
    metalness: 0.08,
    clearcoat: 0.8,
    clearcoatRoughness: 0.22,
    envMapIntensity: 0.9,
  });
  m.wing = new THREE.MeshPhysicalMaterial({
    color: 0xc1ccd3,
    roughness: 0.34,
    metalness: 0.55,
    clearcoat: 0.45,
    clearcoatRoughness: 0.25,
    envMapIntensity: 1.0,
  });
  m.winglet = new THREE.MeshPhysicalMaterial({
    color: look.winglet,
    roughness: 0.3,
    metalness: 0.22,
    clearcoat: 0.82,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.0,
    side: THREE.DoubleSide,
  });
  m.fin = new THREE.MeshPhysicalMaterial({
    color: look.fin,
    roughness: 0.31,
    metalness: 0.15,
    clearcoat: 0.86,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.0,
    side: THREE.DoubleSide,
  });
  m.finDecal = new THREE.MeshStandardMaterial({
    map: finDecalTextures.comac,
    transparent: true,
    depthWrite: false,
    roughness: 0.4,
    metalness: 0.0,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    envMapIntensity: 0.5,
  });
  m.nacelle = new THREE.MeshPhysicalMaterial({
    color: 0xf0f3f4,
    roughness: 0.28,
    metalness: 0.1,
    clearcoat: 0.85,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.0,
    side: THREE.DoubleSide,
  });
  m.nacelleAccent = new THREE.MeshPhysicalMaterial({
    color: look.nacelleAccent,
    roughness: 0.3,
    metalness: 0.2,
    clearcoat: 0.85,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.0,
    side: THREE.DoubleSide,
  });
  m.nacelleLabel = new THREE.MeshStandardMaterial({
    map: nacelleLabelTexture,
    transparent: true,
    depthWrite: false,
    roughness: 0.42,
    metalness: 0.0,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    side: THREE.DoubleSide,
  });
  m.chrome = new THREE.MeshStandardMaterial({
    color: 0xdfe5e8,
    roughness: 0.12,
    metalness: 1.0,
    envMapIntensity: 1.2,
  });
  m.spiral = new THREE.MeshStandardMaterial({
    color: 0xe5b45e,
    roughness: 0.26,
    metalness: 0.86,
    envMapIntensity: 1.0,
  });
  m.metal = new THREE.MeshStandardMaterial({
    color: 0x89969f,
    roughness: 0.32,
    metalness: 0.85,
    envMapIntensity: 0.95,
  });
  m.strut = new THREE.MeshStandardMaterial({
    color: 0x64717b,
    roughness: 0.38,
    metalness: 0.78,
    envMapIntensity: 0.9,
  });
  m.dark = new THREE.MeshStandardMaterial({
    color: 0x0b1116,
    roughness: 0.62,
    metalness: 0.35,
    envMapIntensity: 0.6,
  });
  m.inlet = new THREE.MeshStandardMaterial({
    color: 0x0a1218,
    roughness: 0.48,
    metalness: 0.55,
    side: THREE.DoubleSide,
    envMapIntensity: 0.5,
  });
  m.fanBlade = new THREE.MeshStandardMaterial({
    color: 0x8b959c,
    roughness: 0.24,
    metalness: 0.96,
    side: THREE.DoubleSide,
    envMapIntensity: 1.1,
  });
  m.fanDark = new THREE.MeshStandardMaterial({
    color: 0x252b30,
    roughness: 0.55,
    metalness: 0.55,
  });
  m.heat = new THREE.MeshStandardMaterial({
    color: 0x716b65,
    roughness: 0.35,
    metalness: 1.0,
    side: THREE.DoubleSide,
    envMapIntensity: 1.0,
  });
  m.rubber = new THREE.MeshStandardMaterial({
    color: 0x090b0d,
    roughness: 0.9,
    metalness: 0.0,
  });
  m.hub = new THREE.MeshStandardMaterial({
    color: 0xb7c1c8,
    roughness: 0.26,
    metalness: 0.9,
    envMapIntensity: 1.0,
  });
  m.antenna = new THREE.MeshStandardMaterial({
    color: 0x99a4ab,
    roughness: 0.4,
    metalness: 0.48,
  });
  m.line = new THREE.LineBasicMaterial({
    color: 0x2d3d47,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
  });
  m.pod = new THREE.MeshStandardMaterial({
    color: 0xa8b4bc,
    roughness: 0.4,
    metalness: 0.5,
  });
  m.wingRib = new THREE.LineBasicMaterial({
    color: 0x6adfd7,
    transparent: true,
    opacity: 0.36,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  // Fresnel-style hologram used by the X-ray inspection mode.
  m.xray = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(0x55ddd2) },
      uOpacity: { value: 1.0 },
    },
    vertexShader: [
      'varying vec3 vN;',
      'varying vec3 vV;',
      'void main() {',
      '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
      '  vN = normalize(normalMatrix * normal);',
      '  vV = normalize(-mv.xyz);',
      '  gl_Position = projectionMatrix * mv;',
      '}',
    ].join('\n'),
    fragmentShader: [
      'uniform vec3 uColor;',
      'uniform float uOpacity;',
      'varying vec3 vN;',
      'varying vec3 vV;',
      'void main() {',
      '  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.15);',
      '  float a = (0.035 + f * 0.42) * uOpacity;',
      '  vec3 col = uColor * (0.38 + f * 1.25);',
      '  gl_FragColor = vec4(col, a);',
      '  #include <tonemapping_fragment>',
      '  #include <colorspace_fragment>',
      '}',
    ].join('\n'),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  return m;
}

// ---------------------------------------------------------------------------
// Wings, tip, empennage, details
// ---------------------------------------------------------------------------

function buildInterior(m) {
  const g = new THREE.Group();
  g.name = 'cabin-and-structure';

  const I = {
    frame: new THREE.LineBasicMaterial({
      color: 0x66e1d7,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }),
    stringer: new THREE.LineBasicMaterial({
      color: 0x48b8c3,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }),
    floor: new THREE.MeshStandardMaterial({ color: 0x243640, roughness: 0.82, metalness: 0.12 }),
    aisle: new THREE.MeshStandardMaterial({ color: 0x38515c, roughness: 0.75, metalness: 0.08 }),
    seat: new THREE.MeshStandardMaterial({
      color: 0x1d506a,
      roughness: 0.68,
      metalness: 0.02,
      emissive: 0x0b2d3e,
      emissiveIntensity: 0.5,
    }),
    head: new THREE.MeshStandardMaterial({
      color: 0xe7cb9a,
      roughness: 0.62,
      metalness: 0.02,
      emissive: 0x3c2d18,
      emissiveIntensity: 0.35,
    }),
    trim: new THREE.MeshStandardMaterial({ color: 0x2f424b, roughness: 0.55, metalness: 0.28 }),
    bin: new THREE.MeshStandardMaterial({
      color: 0xd4dcd8,
      roughness: 0.56,
      metalness: 0.08,
      emissive: 0x1d292b,
      emissiveIntensity: 0.28,
    }),
    light: new THREE.MeshBasicMaterial({ color: 0xffdda6, toneMapped: false }),
    screen: new THREE.MeshBasicMaterial({ color: 0x76f0e6, toneMapped: false }),
    screenWarm: new THREE.MeshBasicMaterial({ color: 0xffc777, toneMapped: false }),
    dark: new THREE.MeshStandardMaterial({ color: 0x121c23, roughness: 0.52, metalness: 0.32 }),
    metal: new THREE.MeshStandardMaterial({ color: 0x93a2a9, roughness: 0.38, metalness: 0.82 }),
    cargo: new THREE.MeshStandardMaterial({ color: 0xb6ae9d, roughness: 0.68, metalness: 0.18 }),
    cargoTrim: new THREE.MeshStandardMaterial({ color: 0x6f7c80, roughness: 0.5, metalness: 0.45 }),
  };
  g.userData.materials = I;

  // --- Fuselage frames and stringers -------------------------------------
  const frameXs = [];
  for (let x = -12.8; x <= 12.9; x += 1.6) frameXs.push(x);
  for (const x of frameXs) {
    const p = fuselageAt(x);
    const pts = [];
    for (let j = 0; j < 56; j++) {
      const a = (j / 56) * Math.PI * 2;
      pts.push(x, p.cy + p.ry * 0.975 * Math.cos(a), p.rz * 0.975 * Math.sin(a));
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const ring = new THREE.LineLoop(geo, I.frame);
    ring.renderOrder = 4;
    ring.userData.structure = true;
    g.add(ring);
  }
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2 + 0.26;
    const pts = [];
    for (let i = 0; i <= 28; i++) {
      const x = lerp(-13.2, 13.2, i / 28);
      const p = fuselageAt(x);
      pts.push(x, p.cy + p.ry * 0.972 * Math.cos(a), p.rz * 0.972 * Math.sin(a));
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const line = new THREE.Line(geo, I.stringer);
    line.renderOrder = 3;
    line.userData.structure = true;
    g.add(line);
  }

  // --- Cabin floor structure (beams under the carpet) ----------------------
  const floorY = CABIN_FLOOR_Y;
  for (let x = -12.6; x <= 14.2; x += 1.6) {
    const hw = fuselageSideZAt(x, floorY - 0.1) - 0.06;
    const beam = makeMesh(new THREE.BoxGeometry(0.075, 0.12, hw * 2), I.trim, {
      cast: false,
      receive: false,
    });
    beam.position.set(x, floorY - 0.08, 0);
    g.add(beam);
  }

  // --- Passenger cabin (rebuilt per layout) and flight deck ---------------
  const IM = createInteriorMaterials();
  Object.assign(I, { cabin: IM });
  const cabinSlot = new THREE.Group();
  cabinSlot.name = 'cabin-slot';
  g.add(cabinSlot);
  const deck = buildFlightDeck();
  g.add(deck);
  const deckBulkhead = buildBulkhead(IM.partition, DECK_BULKHEAD_X - 0.03, fuselageSideZAt, 0, 0, 0, {
    floor: floorY,
    top: 5.72,
    door: { w: 0.78, h: 1.98 },
  });
  deckBulkhead.name = 'flight-deck-bulkhead';
  g.add(deckBulkhead);
  const aftBulkhead = buildBulkhead(IM.partition, CABIN_AFT_X - 0.04, fuselageSideZAt, 0, 0, 0, {
    floor: floorY,
    top: 5.62,
  });
  aftBulkhead.name = 'aft-pressure-bulkhead';
  g.add(aftBulkhead);
  g.userData.cabinSlot = cabinSlot;
  g.userData.deck = deck;

  // --- Overhead bins and cabin lighting ----------------------------------
  for (const side of [-1, 1]) {
    for (let k = 0; k < 6; k++) {
      const bin = makeMesh(new THREE.BoxGeometry(3.16, 0.3, 0.5), I.bin, {
        cast: false,
        receive: false,
      });
      bin.position.set(-9.8 + k * 3.3, 5.2, side * 1.24);
      bin.userData.ceiling = true;
      g.add(bin);
    }
    const strip = makeMesh(new THREE.BoxGeometry(18.6, 0.022, 0.07), I.light, {
      cast: false,
      receive: false,
    });
    strip.position.set(-1.6, 5.045, side * 1.24);
    strip.userData.ceiling = true;
    g.add(strip);
  }
  for (let k = 0; k < 8; k++) {
    const ceilingLight = makeMesh(new THREE.BoxGeometry(1.25, 0.025, 0.16), I.light, {
      cast: false,
      receive: false,
    });
    ceilingLight.position.set(8.2 - k * 2.65, 5.56, 0);
    ceilingLight.userData.ceiling = true;
    g.add(ceilingLight);
  }
  // central ceiling spine
  const spine = makeMesh(new THREE.BoxGeometry(21.5, 0.05, 0.34), I.trim, {
    cast: false,
    receive: false,
  });
  spine.position.set(-0.6, 5.6, 0);
  spine.userData.ceiling = true;
  g.add(spine);

  // --- Cargo holds under the cabin floor ----------------------------------
  // LD3-45-size containers: three ahead of the wing box, four behind the
  // main-gear bay, under the cabin floor
  const cargoX = [11.55, 9.9, 8.25, -2.7, -4.35, -6.0, -7.65];
  for (const x of cargoX) {
    const uld = makeMesh(new THREE.BoxGeometry(1.42, 1.04, 1.08), I.cargo, {
      cast: false,
      receive: false,
    });
    uld.position.set(x, 2.62, 0);
    g.add(uld);
    const door = makeMesh(new THREE.BoxGeometry(0.025, 0.52, 0.72), I.cargoTrim, {
      cast: false,
      receive: false,
    });
    door.position.set(x + 0.725, 2.62, 0);
    g.add(door);
  }
  for (const x of [9.9, -5.2]) {
    const holdFloor = makeMesh(new THREE.BoxGeometry(5.8, 0.06, 1.35), I.trim, {
      cast: false,
      receive: false,
    });
    holdFloor.position.set(x, 2.06, 0);
    g.add(holdFloor);
  }
  // landing-gear bay recesses
  g.traverse((o) => {
    if (o.isMesh || o.isInstancedMesh) {
      o.castShadow = false;
      o.receiveShadow = false;
      o.userData.noOcclude = true;
    }
  });
  return g;
}

// ---------------------------------------------------------------------------
// Wing, tail and their control surfaces
//
// The fixed wing is lofted in spanwise pieces with the trailing edge left out
// wherever something moves, and every flap, aileron, spoiler, slat, elevator
// and the rudder is its own solid on a hinge. Spans and chords follow the
// usual single-aisle arrangement visible on the C919: two Fowler flap
// segments per wing split at the trailing-edge kink, an outboard aileron,
// five spoiler panels ahead of the flaps and five slat segments either side
// of the engine pylon. Deflection angles are representative, not COMAC data.
// ---------------------------------------------------------------------------

function sectionPoint(st, c, upper, zs = 0) {
  const yc = nacaCamber(c, st.camber || 0, st.camberPos);
  const yt = nacaHalfThickness(c, st.thickness);
  const dx = -(c - 0.25) * st.chord;
  const dy = (upper ? yc + yt : yc - yt) * st.chord;
  const phi = THREE.MathUtils.degToRad(st.twist || 0);
  const cs = Math.cos(phi);
  const sn = Math.sin(phi);
  const rx = dx * cs - dy * sn;
  const ry = dx * sn + dy * cs;
  const cant = st.cant || 0;
  return new THREE.Vector3(
    st.le + (st.xShift || 0) - 0.25 * st.chord + rx,
    st.y + ry * Math.cos(cant),
    (st.z ?? zs) - ry * Math.sin(cant)
  );
}
const wingPt = (z, c, upper) => sectionPoint(evalWing(z), c, upper, z);
const stabPt = (z, c, upper) => sectionPoint(evalStab(z), c, upper, z);
const finPt = (t, c, upper) => {
  const st = finAt(t);
  const yt = nacaHalfThickness(c, st.thickness);
  return new THREE.Vector3(st.le - c * st.chord, st.y, (upper ? 1 : -1) * yt * st.chord);
};
const midPt = (pt, s, c) => pt(s, c, true).add(pt(s, c, false)).multiplyScalar(0.5);

const INBOARD_FLAP = { z0: 2.3, z1: 6.3 };
const OUTBOARD_FLAP = { z0: 6.4, z1: 12.4 };
const AILERON = { z0: 12.75, z1: 15.9, cut: 0.74 };
const ELEVATOR = { z0: 0.95, z1: 6.0, cut: 0.68 };
const RUDDER = { t0: 0.07, t1: 1, cut: 0.68 };
const FLAP_CHORD_IN = 0.9; // metres, near-constant inboard of the kink
const SLAT_SPANS = [
  [2.65, 5.25],
  [6.95, 9.2],
  [9.26, 11.55],
  [11.61, 13.9],
  [13.96, 16.15],
];
const SPOILER_SPANS = [
  { z0: 3.3, z1: 5.2, ground: true },
  { z0: 6.6, z1: 8.0 },
  { z0: 8.05, z1: 9.45 },
  { z0: 9.5, z1: 10.9 },
  { z0: 10.95, z1: 12.3 },
];
const FLAP_TRACKS = [4.35, 7.6, 9.75, 11.85];

// flap lever detents: flap and slat angle in degrees
export const FLAP_DETENTS = [
  { label: '0', flap: 0, slat: 0 },
  { label: '1', flap: 10, slat: 18 },
  { label: '2', flap: 15, slat: 22 },
  { label: '3', flap: 25, slat: 22 },
  { label: 'FULL', flap: 38, slat: 27 },
];
const FLAP_FULL = FLAP_DETENTS[FLAP_DETENTS.length - 1].flap;
const SLAT_FULL = FLAP_DETENTS[FLAP_DETENTS.length - 1].slat;

// chord fraction where the flap begins
function flapCut(z) {
  const kink = 1 - FLAP_CHORD_IN / evalWing(WING_KINK_Z).chord;
  if (z <= WING_KINK_Z) return 1 - FLAP_CHORD_IN / evalWing(z).chord;
  return lerp(kink, 0.72, clamp((z - WING_KINK_Z) / (OUTBOARD_FLAP.z1 - WING_KINK_Z)));
}

function spanSteps(s0, s1, pitch = 0.42) {
  return Math.max(1, Math.ceil(Math.abs(s1 - s0) / pitch));
}

function outlineOf(m, opts) {
  const lines = new THREE.LineSegments(buildOutlineGeometry(opts), m.line);
  lines.userData.noOcclude = true;
  lines.renderOrder = 2;
  return lines;
}

function buildWingGroup(m) {
  const group = new THREE.Group();
  group.name = 'wing-cluster';

  // fixed structure: full-chord pieces between the cut-outs
  const segments = [
    [0.55, INBOARD_FLAP.z0, null],
    [INBOARD_FLAP.z0, INBOARD_FLAP.z1, flapCut],
    [INBOARD_FLAP.z1, OUTBOARD_FLAP.z0, null],
    [OUTBOARD_FLAP.z0, OUTBOARD_FLAP.z1, flapCut],
    [OUTBOARD_FLAP.z1, AILERON.z0, null],
    [AILERON.z0, AILERON.z1, () => AILERON.cut],
    [AILERON.z1, WINGLET_Z, null],
  ];
  const main = mergeGeometries(
    segments.map(([z0, z1, cut], i) =>
      buildSlabGeometry({
        s0: z0,
        s1: z1,
        steps: spanSteps(z0, z1),
        point: wingPt,
        upper: cut ? (z) => [0, cut(z)] : [0, 1],
        n: 12,
        capEnd: i < segments.length - 1,
      })
    )
  );
  const tip = buildSpanAirfoilGeometry({
    z0: 0,
    z1: 1,
    steps: 22,
    closeStart: false,
    evaluate: (t) => evalWinglet(t),
  }).geometry;

  const wingSides = {};
  const controls = [];
  for (const side of [1, -1]) {
    const g = new THREE.Group();
    g.scale.z = side;
    g.add(makeMesh(main, m.wing));
    g.add(makeMesh(tip, m.winglet));
    const set = { side, flaps: [], slats: [], spoilers: [], aileron: null };

    // ---- Fowler flaps ------------------------------------------------------
    for (const span of [INBOARD_FLAP, OUTBOARD_FLAP]) {
      const z0 = span.z0 + 0.015;
      const z1 = span.z1 - 0.015;
      const range = (z) => [flapCut(z), 1];
      const flap = makeMesh(
        buildSlabGeometry({ s0: z0, s1: z1, steps: spanSteps(z0, z1, 0.6), point: wingPt, upper: range, n: 7, nose: 0.85 }),
        m.wing
      );
      const parts = [flap, outlineOf(m, { s0: z0, s1: z1, steps: spanSteps(z0, z1, 0.6), point: wingPt, range })];
      // the aft half of each flap-track fairing rides on the flap
      for (const tz of FLAP_TRACKS) {
        if (tz < z0 || tz > z1) continue;
        const low = wingPt(tz, flapCut(tz), false);
        const aft = makeMesh(new THREE.SphereGeometry(1, 18, 10), m.pod);
        aft.scale.set(0.52, 0.11, 0.14);
        aft.position.set(low.x - 0.06, low.y - 0.1, tz);
        parts.push(aft);
        const fwd = makeMesh(new THREE.SphereGeometry(1, 18, 10), m.pod);
        fwd.scale.set(1.25, 0.14, 0.16);
        fwd.position.set(low.x + 0.62, low.y - 0.06, tz);
        g.add(fwd);
      }
      const pivot = makeHinged(parts, midPt(wingPt, z0, flapCut(z0)), midPt(wingPt, z1, flapCut(z1)));
      pivot.name = 'flap';
      g.add(pivot);
      const zm = (z0 + z1) / 2;
      set.flaps.push({ pivot, chord: (1 - flapCut(zm)) * evalWing(zm).chord });
    }

    // ---- aileron -----------------------------------------------------------
    {
      const z0 = AILERON.z0 + 0.012;
      const z1 = AILERON.z1 - 0.012;
      const range = [AILERON.cut, 1];
      const mesh = makeMesh(
        buildSlabGeometry({ s0: z0, s1: z1, steps: spanSteps(z0, z1, 0.6), point: wingPt, upper: range, n: 6, nose: 0.9 }),
        m.wing
      );
      const pivot = makeHinged(
        [mesh, outlineOf(m, { s0: z0, s1: z1, steps: 6, point: wingPt, range })],
        midPt(wingPt, z0, AILERON.cut),
        midPt(wingPt, z1, AILERON.cut)
      );
      pivot.name = 'aileron';
      g.add(pivot);
      set.aileron = pivot;
    }

    // ---- spoilers: thin panels in the upper skin ahead of the flaps ---------
    for (const sp of SPOILER_SPANS) {
      const range = (z) => [flapCut(z) - 0.165, flapCut(z) - 0.004];
      const skin = (z, c, upper) => {
        const p = wingPt(z, c, true);
        p.y += upper ? 0.013 : -0.02;
        return p;
      };
      const mesh = makeMesh(
        buildSlabGeometry({ s0: sp.z0, s1: sp.z1, steps: 4, point: skin, upper: range, n: 3 }),
        m.wing
      );
      const pivot = makeHinged(
        [mesh, outlineOf(m, { s0: sp.z0, s1: sp.z1, steps: 4, point: skin, range })],
        wingPt(sp.z0, range(sp.z0)[0], true),
        wingPt(sp.z1, range(sp.z1)[0], true)
      );
      pivot.name = 'spoiler';
      g.add(pivot);
      set.spoilers.push({ pivot, ground: Boolean(sp.ground) });
    }

    // ---- leading-edge slats: shells that wrap the nose of the section -------
    for (const [z0, z1] of SLAT_SPANS) {
      const shell = (z, c, upper) => {
        const st = evalWing(z);
        return sectionPoint({ ...st, le: st.le + 0.016, chord: st.chord + 0.016, thickness: st.thickness * 1.1 }, c, upper, z);
      };
      const mesh = makeMesh(
        buildSlabGeometry({ s0: z0, s1: z1, steps: spanSteps(z0, z1, 0.6), point: shell, upper: [0, 0.15], lower: [0, 0.065], n: 8 }),
        m.wing
      );
      const pivot = makeHinged(
        [mesh, outlineOf(m, { s0: z0, s1: z1, steps: 5, point: shell, range: [0.02, 0.15] })],
        wingPt(z0, 0.11, false),
        wingPt(z1, 0.11, false)
      );
      pivot.name = 'slat';
      g.add(pivot);
      set.slats.push({ pivot, chord: evalWing((z0 + z1) / 2).chord });
    }

    // Internal wing box: spars and ribs, tucked just beneath the skin. They
    // stay hidden in normal lighting and appear when the skin turns to X-ray.
    const sp = [];
    for (const c of [0.2, 0.34, 0.58, 0.68]) {
      let prev = null;
      for (let k = 0; k <= 32; k++) {
        const z = lerp(1.2, 15.1, k / 32);
        const p = wingPoint(z, c, true, -0.045);
        if (prev) sp.push(prev.x, prev.y, prev.z, p.x, p.y, p.z);
        prev = p;
      }
    }
    for (let z = 3.1; z <= 14.4; z += 1.55) {
      let prev = null;
      for (let k = 0; k <= 9; k++) {
        const c = lerp(0.17, 0.7, k / 9);
        const p = wingPoint(z, c, true, -0.045);
        if (prev) sp.push(prev.x, prev.y, prev.z, p.x, p.y, p.z);
        prev = p;
      }
    }
    const sgeo = new THREE.BufferGeometry();
    sgeo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    const skeleton = new THREE.LineSegments(sgeo, m.wingRib);
    skeleton.userData.noOcclude = true;
    skeleton.renderOrder = 3;
    g.add(skeleton);

    group.add(g);
    wingSides[side > 0 ? 'starboard' : 'port'] = g;
    controls.push(set);
  }

  return { group, port: wingSides.port, starboard: wingSides.starboard, controls };
}

function buildEmpennage(m) {
  const group = new THREE.Group();
  group.name = 'empennage';

  // Vertical fin: fixed box ahead of the rudder hinge line
  const finGeo = mergeGeometries([
    buildSlabGeometry({ s0: 0, s1: RUDDER.t0, steps: 2, point: finPt, n: 12, capStart: false, capEnd: true }),
    buildSlabGeometry({ s0: RUDDER.t0, s1: 1, steps: 24, point: finPt, upper: [0, RUDDER.cut], n: 12, capStart: false }),
  ]);
  const fin = makeMesh(finGeo, m.fin);
  fin.userData.noOcclude = false;
  group.add(fin);

  // Rudder, carrying its own share of the tail artwork
  const rt0 = RUDDER.t0 + 0.006;
  const rudderParts = [
    makeMesh(
      buildSlabGeometry({ s0: rt0, s1: 1, steps: 22, point: finPt, upper: [RUDDER.cut, 1], n: 6, nose: 0.9 }),
      m.fin
    ),
  ];
  // Fin decals (separate port/starboard UV orientation so both read correctly)
  for (const side of [1, -1]) {
    const fixed = makeMesh(buildFinDecalGeometry(side, 0.052, RUDDER.cut - 0.004, 0.035, 0.972), m.finDecal, {
      cast: false,
      receive: false,
      noOcclude: true,
    });
    fixed.renderOrder = 3;
    group.add(fixed);
    const moving = makeMesh(buildFinDecalGeometry(side, RUDDER.cut + 0.012, 0.948, rt0 + 0.006, 0.972), m.finDecal, {
      cast: false,
      receive: false,
      noOcclude: true,
    });
    moving.renderOrder = 3;
    rudderParts.push(moving);
    // hinge-line engraving
    const pts = [];
    let prev = null;
    for (let k = 0; k <= 12; k++) {
      const p = finSurfacePoint(lerp(rt0, 0.995, k / 12), RUDDER.cut, side, 0.034);
      if (prev) pts.push(prev.x, prev.y, prev.z, p.x, p.y, p.z);
      prev = p;
    }
    const lgeo = new THREE.BufferGeometry();
    lgeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const line = new THREE.LineSegments(lgeo, m.line);
    line.userData.noOcclude = true;
    line.renderOrder = 4;
    group.add(line);
  }
  const rudder = makeHinged(rudderParts, midPt(finPt, rt0, RUDDER.cut), midPt(finPt, 1, RUDDER.cut));
  rudder.name = 'rudder';
  group.add(rudder);

  // Dorsal fin fillet
  const fillet = makeMesh(new THREE.SphereGeometry(1, 24, 12), m.fin);
  fillet.scale.set(1.75, 0.36, 0.13);
  fillet.position.set(-10.55, 6.13, 0);
  fillet.rotation.z = -0.09;
  group.add(fillet);

  // Horizontal stabilisers with elevators
  const stabSegments = [
    [0.35, ELEVATOR.z0, null],
    [ELEVATOR.z0, ELEVATOR.z1, ELEVATOR.cut],
    [ELEVATOR.z1, STAB_TIP_Z, null],
  ];
  const stabGeo = mergeGeometries(
    stabSegments.map(([z0, z1, cut]) =>
      buildSlabGeometry({ s0: z0, s1: z1, steps: spanSteps(z0, z1), point: stabPt, upper: cut ? [0, cut] : [0, 1], n: 12 })
    )
  );
  const ez0 = ELEVATOR.z0 + 0.012;
  const ez1 = ELEVATOR.z1 - 0.012;
  const elevGeo = buildSlabGeometry({
    s0: ez0,
    s1: ez1,
    steps: spanSteps(ez0, ez1, 0.6),
    point: stabPt,
    upper: [ELEVATOR.cut, 1],
    n: 6,
    nose: 0.9,
  });
  const elevators = [];
  for (const side of [1, -1]) {
    const g = new THREE.Group();
    g.scale.z = side;
    g.add(makeMesh(stabGeo, m.wing));
    const pivot = makeHinged(
      [
        makeMesh(elevGeo.clone(), m.wing),
        outlineOf(m, { s0: ez0, s1: ez1, steps: 8, point: stabPt, range: [ELEVATOR.cut, 1] }),
      ],
      midPt(stabPt, ez0, ELEVATOR.cut),
      midPt(stabPt, ez1, ELEVATOR.cut)
    );
    pivot.name = 'elevator';
    g.add(pivot);
    elevators.push(pivot);
    group.add(g);
  }
  group.userData.controls = { rudder, elevators };
  return group;
}

function buildAntenna(parent, m, x, top = true) {
  const shape = new THREE.Shape();
  shape.moveTo(-0.22, 0);
  shape.lineTo(0.2, 0);
  shape.lineTo(0.11, 0.25);
  shape.lineTo(-0.05, 0.25);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.035,
    bevelEnabled: false,
    steps: 1,
  });
  geo.translate(0, 0, -0.0175);
  const mesh = makeMesh(geo, m.antenna);
  const baseY = top ? fuselageTopAt(x) - 0.015 : fuselageBottomAt(x) + 0.015;
  mesh.position.set(x, baseY, 0);
  if (!top) mesh.scale.y = -1;
  parent.add(mesh);
}

function buildFuselageDetails(root, m) {
  // blade antennas on the crown and belly
  for (const x of [10.15, 1.55, -7.7]) buildAntenna(root, m, x, true);
  for (const x of [6.95, -2.55]) buildAntenna(root, m, x, false);

  // pitot probes / AoA vanes near the flight deck (stored separately so the
  // exploded radome can take its probes with it)
  const probes = new THREE.Group();
  probes.name = 'nose-probes';
  for (const side of [1, -1]) {
    // Seat the probes just proud of the revised, fuller nose skin.
    const p1 = new THREE.Vector3(17.27, 3.56, side * (fuselageSideZAt(17.27, 3.56) - 0.015));
    const p2 = new THREE.Vector3(17.53, 3.56, side * (fuselageSideZAt(17.53, 3.56) - 0.015));
    probes.add(rodBetween(p1, p2, 0.018, m.chrome, 8));
    const p3 = new THREE.Vector3(16.55, 4.0, side * (fuselageSideZAt(16.55, 4.0) - 0.012));
    const p4 = new THREE.Vector3(16.38, 4.02, side * (fuselageSideZAt(16.38, 4.02) - 0.012));
    probes.add(rodBetween(p4, p3, 0.028, m.antenna, 6));
  }
  return probes;
}

// ---------------------------------------------------------------------------
// Engines
// ---------------------------------------------------------------------------

// Fan cowl / O-duct reverser outline as [x, radius]: 2.5 m maximum diameter,
// with the 5.2 m overall nacelle length running from the inlet lip to the
// tip of the core exhaust plug.
const NACELLE_FRONT_X = 7.37;
const NACELLE_PROFILE = [
  [7.37, 1.13],
  [7.29, 1.19],
  [7.12, 1.228],
  [6.75, 1.247],
  [6.2, 1.25],
  [5.5, 1.238],
  [4.95, 1.2],
  [4.55, 1.15],
];
const NACELLE_ACCENT_PROFILE = [
  [4.55, 1.15],
  [4.2, 1.095],
  [3.85, 1.03],
  [3.52, 0.965],
];
const BYPASS_EXIT_X = 3.52;
const NACELLE_PLUG_TIP_X = NACELLE_FRONT_X - 5.2;

function nacelleOuterRadius(x) {
  const prof = [...NACELLE_PROFILE, ...NACELLE_ACCENT_PROFILE.slice(1)];
  if (x >= prof[0][0]) return prof[0][1];
  for (let i = 0; i < prof.length - 1; i++) {
    const a = prof[i];
    const b = prof[i + 1];
    if (x <= a[0] && x >= b[0]) {
      const t = (a[0] - x) / (a[0] - b[0]);
      return lerp(a[1], b[1], t);
    }
  }
  return prof[prof.length - 1][1];
}

function buildFanRotor(m) {
  const rotor = new THREE.Group();
  const bladeGeo = (() => {
    const radialSteps = 5;
    const chordSteps = 5;
    const positions = [];
    const indices = [];
    for (let i = 0; i <= radialSteps; i++) {
      const s = i / radialSteps;
      const rr = lerp(0.235, 0.94, s);
      const chord = lerp(0.14, 0.25, s);
      const sweep = 0.33 * s * s;
      const twist = 0.78 - 0.42 * s;
      for (let j = 0; j <= chordSteps; j++) {
        const u = j / chordSteps - 0.5;
        const tang = u * chord;
        const camber = 0.055 * Math.sin(Math.PI * (j / chordSteps)) * Math.sin(Math.PI * s * 0.9 + 0.35);
        const x = sweep + tang * Math.sin(twist) + camber;
        const z = tang * Math.cos(twist);
        positions.push(x, rr, z);
      }
    }
    const row = chordSteps + 1;
    for (let i = 0; i < radialSteps; i++) {
      for (let j = 0; j < chordSteps; j++) {
        const a = i * row + j;
        const b = a + 1;
        const c = a + row;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    return g;
  })();

  const bladeCount = 18;
  for (let i = 0; i < bladeCount; i++) {
    const blade = makeMesh(bladeGeo, m.fanBlade, { receive: false });
    blade.rotation.x = (i / bladeCount) * Math.PI * 2;
    rotor.add(blade);
  }

  // spinner
  const spinnerGeo = new THREE.ConeGeometry(0.235, 0.62, 36, 1, false);
  spinnerGeo.rotateZ(-Math.PI / 2);
  const spinner = makeMesh(spinnerGeo, m.chrome);
  spinner.position.x = 0.26;
  rotor.add(spinner);
  const spinnerRoot = makeMesh(new THREE.CylinderGeometry(0.238, 0.238, 0.06, 32), m.metal);
  spinnerRoot.rotation.z = -Math.PI / 2;
  spinnerRoot.position.x = -0.02;
  rotor.add(spinnerRoot);

  // Gold spiral on the spinner: a rotation cue that, unlike evenly spaced fan
  // blades, cannot alias into looking stationary at common screen refresh rates.
  for (const [px, angle] of [
    [0.05, 0.0],
    [0.17, 1.15],
    [0.29, 2.3],
    [0.41, 3.45],
  ]) {
    const radius = Math.max(0.028, 0.235 * ((0.57 - px) / 0.62));
    const arc = makeMesh(new THREE.TorusGeometry(radius, 0.013, 6, 22, 1.28), m.spiral, {
      receive: false,
    });
    arc.rotation.y = Math.PI / 2;
    arc.position.x = px;
    const pivot = new THREE.Group();
    pivot.rotation.x = angle;
    pivot.add(arc);
    rotor.add(pivot);
  }
  return rotor;
}

function buildNacelleLabel(m, side) {
  const x0 = 4.98;
  const x1 = 6.76;
  const phiC = side * 0.86;
  const halfPhi = 0.175;
  const nx = 12;
  const np = 3;
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let i = 0; i <= nx; i++) {
    const tx = i / nx;
    const x = lerp(x0, x1, tx);
    const r = nacelleOuterRadius(x) + 0.012;
    for (let j = 0; j <= np; j++) {
      const tp = j / np;
      const phi = phiC + lerp(-halfPhi, halfPhi, tp);
      positions.push(x, Math.cos(phi) * r, Math.sin(phi) * r);
      uvs.push(side > 0 ? tx : 1 - tx, 1 - tp);
    }
  }
  const row = np + 1;
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < np; j++) {
      const a = i * row + j;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mesh = makeMesh(geo, m.nacelleLabel, { cast: false, receive: false, noOcclude: true });
  mesh.renderOrder = 3;
  return mesh;
}

// Axial compressor / turbine blade ring used by the engine core hidden inside
// each nacelle (revealed in X-ray mode) and by the dedicated Engine Lab.
function makeCoreBladeGeometry({ rIn, rOut, chordRoot, chordTip, twistRoot = 0.7, twistTip = 0.34, sweep = 0.12 }) {
  const radialSteps = 3;
  const chordSteps = 3;
  const positions = [];
  const indices = [];
  for (let i = 0; i <= radialSteps; i++) {
    const s = i / radialSteps;
    const rr = lerp(rIn, rOut, s);
    const chord = lerp(chordRoot, chordTip, s);
    const twist = lerp(twistRoot, twistTip, s);
    for (let j = 0; j <= chordSteps; j++) {
      const u = j / chordSteps - 0.5;
      const tang = u * chord;
      const x = sweep * s * s + tang * Math.sin(twist);
      const z = tang * Math.cos(twist);
      positions.push(x, rr, z);
    }
  }
  const row = chordSteps + 1;
  for (let i = 0; i < radialSteps; i++) {
    for (let j = 0; j < chordSteps; j++) {
      const a = i * row + j;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function makeBladeRing({ material, x, rIn, rOut, count, chordRoot, chordTip, twistRoot, twistTip, sweep = 0.1, spin = 0 }) {
  const geo = makeCoreBladeGeometry({ rIn, rOut, chordRoot, chordTip, twistRoot, twistTip, sweep });
  const mesh = new THREE.InstancedMesh(geo, material, count);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    dummy.position.set(x, 0, 0);
    dummy.rotation.set((i / count) * Math.PI * 2, 0, 0);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  mesh.computeBoundingSphere();
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.userData.noOcclude = true;
  if (spin) mesh.userData.spin = spin;
  return mesh;
}

function buildEngineCore(m) {
  const g = new THREE.Group();
  g.name = 'engine-core';
  const rotors = [];
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0xa34c23,
    emissive: 0xff7623,
    emissiveIntensity: 2.3,
    roughness: 0.45,
    metalness: 0.25,
  });
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xffb45f, toneMapped: false });

  // LP compressor drum
  const hpDrum = latheAlongX(
    [
      [0.23, 6.28],
      [0.27, 6.08],
      [0.3, 5.86],
      [0.31, 5.64],
      [0.32, 5.42],
      [0.34, 5.24],
    ],
    m.metal,
    36
  );
  g.add(hpDrum);

  // Booster + high-pressure compressor stages
  const compStages = [
    [6.12, 0.24, 0.6, 18, 0.1, 0.17, 0.72],
    [5.94, 0.25, 0.57, 20, 0.09, 0.15, 0.7],
    [5.76, 0.26, 0.54, 22, 0.085, 0.14, 0.68],
    [5.58, 0.27, 0.51, 24, 0.075, 0.125, 0.66],
    [5.4, 0.28, 0.48, 26, 0.07, 0.115, 0.64],
    [5.22, 0.29, 0.45, 28, 0.062, 0.105, 0.62],
  ];
  compStages.forEach(([x, rIn, rOut, count, cr, ct, tw], i) => {
    const rotor = makeBladeRing({
      material: m.fanBlade,
      x,
      rIn,
      rOut,
      count,
      chordRoot: cr,
      chordTip: ct,
      twistRoot: tw,
      twistTip: tw * 0.55,
      sweep: 0.12,
      spin: 0.72,
    });
    g.add(rotor);
    rotors.push(rotor);
    if (i < compStages.length - 1) {
      const stator = makeBladeRing({
        material: m.fanDark,
        x: x - 0.09,
        rIn: rIn + 0.015,
        rOut: rOut - 0.035,
        count: count + 4,
        chordRoot: cr * 0.9,
        chordTip: ct * 0.9,
        twistRoot: -tw * 0.55,
        twistTip: -tw * 0.3,
        sweep: -0.06,
      });
      g.add(stator);
    }
  });
  // compressor rear stator vanes
  g.add(
    makeBladeRing({
      material: m.fanDark,
      x: 5.11,
      rIn: 0.31,
      rOut: 0.47,
      count: 32,
      chordRoot: 0.06,
      chordTip: 0.1,
      twistRoot: -0.36,
      twistTip: -0.2,
      sweep: -0.04,
    })
  );

  // Annular combustion chamber
  const flame = makeMesh(new THREE.TorusGeometry(0.41, 0.105, 16, 48), glowMat, {
    cast: false,
    receive: false,
    noOcclude: true,
  });
  flame.rotation.y = Math.PI / 2;
  flame.position.x = 5.01;
  g.add(flame);
  const flameCore = makeMesh(new THREE.TorusGeometry(0.305, 0.045, 12, 40), flameMat, {
    cast: false,
    receive: false,
    noOcclude: true,
  });
  flameCore.rotation.y = Math.PI / 2;
  flameCore.position.x = 5.01;
  g.add(flameCore);
  for (const x of [5.11, 4.91]) {
    const casing = makeMesh(new THREE.TorusGeometry(0.515, 0.03, 8, 48), m.metal, {
      cast: false,
      receive: false,
      noOcclude: true,
    });
    casing.rotation.y = Math.PI / 2;
    casing.position.x = x;
    g.add(casing);
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const nozzle = makeMesh(new THREE.SphereGeometry(0.055, 10, 8), m.metal, {
      cast: false,
      receive: false,
      noOcclude: true,
    });
    nozzle.position.set(5.135, Math.cos(a) * 0.48, Math.sin(a) * 0.48);
    g.add(nozzle);
  }

  // High-pressure turbine (2 stages)
  for (const [x, rOut, count] of [
    [4.82, 0.48, 26],
    [4.65, 0.51, 28],
  ]) {
    const rotor = makeBladeRing({
      material: m.heat,
      x,
      rIn: 0.29,
      rOut,
      count,
      chordRoot: 0.085,
      chordTip: 0.115,
      twistRoot: 0.62,
      twistTip: 0.3,
      sweep: -0.1,
      spin: 0.9,
    });
    g.add(rotor);
    rotors.push(rotor);
  }
  for (const [x, rIn, rOut, count] of [
    [4.735, 0.31, 0.48, 30],
    [4.565, 0.32, 0.52, 32],
  ]) {
    g.add(
      makeBladeRing({
        material: m.fanDark,
        x,
        rIn,
        rOut,
        count,
        chordRoot: 0.06,
        chordTip: 0.09,
        twistRoot: -0.55,
        twistTip: -0.25,
        sweep: 0.05,
      })
    );
  }

  // Low-pressure turbine (4 stages)
  const lpt = [
    [4.41, 0.5, 30, 0.56],
    [4.22, 0.54, 32, 0.56],
    [4.03, 0.58, 34, 0.55],
    [3.84, 0.62, 36, 0.55],
  ];
  for (const [x, rOut, count, spin] of lpt) {
    const rotor = makeBladeRing({
      material: m.heat,
      x,
      rIn: 0.34,
      rOut,
      count,
      chordRoot: 0.09,
      chordTip: 0.13,
      twistRoot: 0.64,
      twistTip: 0.28,
      sweep: -0.12,
      spin,
    });
    g.add(rotor);
    rotors.push(rotor);
    g.add(
      makeBladeRing({
        material: m.fanDark,
        x: x - 0.09,
        rIn: 0.35,
        rOut: rOut - 0.015,
        count: count + 4,
        chordRoot: 0.055,
        chordTip: 0.085,
        twistRoot: -0.52,
        twistTip: -0.22,
        sweep: 0.045,
      })
    );
  }

  // shafts: LP shaft links fan to LPT, HP shaft links compressor to HPT
  addRod(g, new THREE.Vector3(3.72, 0, 0), new THREE.Vector3(6.39, 0, 0), 0.05, m.chrome, 12);
  addRod(g, new THREE.Vector3(4.47, 0, 0), new THREE.Vector3(5.3, 0, 0), 0.093, m.metal, 14);
  addRod(g, new THREE.Vector3(5.3, 0, 0), new THREE.Vector3(5.84, 0, 0), 0.17, m.fanDark, 16);

  return { group: g, rotors };
}

function buildEngineSide(m, side) {
  const group = new THREE.Group();
  group.name = `engine-${side > 0 ? 'starboard' : 'port'}`;
  group.position.set(0, ENG_Y, side * ENG_Z);

  // outer fan cowl: white forward section + livery accent rear section
  const toLathe = (prof) => prof.map(([x, r]) => [r, x]);
  group.add(latheAlongX(toLathe(NACELLE_PROFILE), m.nacelle, 64));
  group.add(latheAlongX(toLathe(NACELLE_ACCENT_PROFILE), m.nacelleAccent, 64));

  // intake duct, opening onto the 78 in (1.98 m) fan
  const duct = [
    [1.1, 7.36],
    [1.045, 7.12],
    [1.012, 6.8],
    [1.0, 6.36],
  ];
  group.add(latheAlongX(duct, m.inlet, 56));

  // polished intake lip
  const lip = makeMesh(new THREE.TorusGeometry(1.118, 0.052, 14, 72), m.chrome);
  lip.rotation.y = Math.PI / 2;
  lip.position.x = NACELLE_FRONT_X + 0.012;
  group.add(lip);

  // thin panel seams on the cowl
  for (const x of [5.93, 4.55]) {
    const ring = makeMesh(new THREE.TorusGeometry(nacelleOuterRadius(x) + 0.006, 0.011, 8, 64), m.chrome, {
      cast: false,
    });
    ring.rotation.y = Math.PI / 2;
    ring.position.x = x;
    group.add(ring);
  }

  // dark fan backdrop
  const backdrop = makeMesh(new THREE.CircleGeometry(1.0, 48), m.inlet);
  backdrop.rotation.y = Math.PI / 2;
  backdrop.position.x = 6.35;
  group.add(backdrop);

  // Compressor, combustor and turbine stack inside the core cowl. It stays
  // hidden in normal lighting and is revealed by X-ray and the Engine Lab.
  const core = buildEngineCore(m);
  group.add(core.group);

  // rotor
  const rotor = buildFanRotor(m);
  rotor.position.x = FAN_FACE_X;
  // blade tips reach the 0.99 m fan radius of the LEAP-1C
  rotor.scale.set(1, 1.05, 1.05);
  group.add(rotor);

  // bypass outlet annulus
  const outlet = makeMesh(new THREE.RingGeometry(0.63, 0.955, 56), m.inlet);
  outlet.rotation.y = Math.PI / 2;
  outlet.position.x = BYPASS_EXIT_X - 0.005;
  group.add(outlet);

  // core cowl, primary nozzle and exhaust plug
  const coreProfile = [
    [0.66, 4.9],
    [0.655, 4.0],
    [0.63, BYPASS_EXIT_X],
    [0.585, 3.15],
    [0.52, 2.78],
  ];
  group.add(latheAlongX(coreProfile, m.heat, 56));
  const plugProfile = [
    [0.4, 2.86],
    [0.36, 2.62],
    [0.24, 2.4],
    [0.03, NACELLE_PLUG_TIP_X],
  ];
  group.add(latheAlongX(plugProfile, m.heat, 48));
  const primaryExit = makeMesh(new THREE.RingGeometry(0.4, 0.52, 48), m.inlet);
  primaryExit.rotation.y = Math.PI / 2;
  primaryExit.position.x = 2.782;
  group.add(primaryExit);
  const coreCap = makeMesh(new THREE.CylinderGeometry(0.66, 0.66, 0.05, 40), m.fanDark);
  coreCap.rotation.z = Math.PI / 2;
  coreCap.position.x = 4.88;
  group.add(coreCap);

  // Nacelle text decal on the outboard shoulder
  group.add(buildNacelleLabel(m, side));

  // Pylon: extruded side profile, shared across the thickness
  // Heights follow the wing: the pylon top sits just inside the wing's lower
  // surface and its belly just inside the fan cowl.
  const pyl = WING_ROOT_Y + WING_DIHEDRAL * ENG_Z - 3.765;
  const pShape = new THREE.Shape();
  pShape.moveTo(6.55, 3.22 + pyl);
  pShape.lineTo(3.45, 3.22 + pyl);
  pShape.quadraticCurveTo(2.85, 3.34 + pyl, 2.18, 3.95 + pyl);
  pShape.lineTo(3.35, 3.99 + pyl);
  pShape.lineTo(6.05, 4.03 + pyl);
  pShape.quadraticCurveTo(6.62, 3.78 + pyl, 6.94, 3.42 + pyl);
  pShape.closePath();
  const pGeo = new THREE.ExtrudeGeometry(pShape, {
    depth: 0.44,
    bevelEnabled: true,
    bevelSize: 0.055,
    bevelThickness: 0.055,
    bevelSegments: 3,
    curveSegments: 10,
    steps: 1,
  });
  pGeo.translate(0, 0, -0.22);
  const pylon = makeMesh(pGeo, m.wing);
  // pylon is placed in aircraft space: engine group is at y=ENG_Y, z=side*ENG_Z
  pylon.position.set(0, -ENG_Y, 0);
  group.add(pylon);

  return { group, rotor, coreRotors: core.rotors };
}

function buildEngines(m) {
  const group = new THREE.Group();
  group.name = 'propulsion';
  const starboard = buildEngineSide(m, 1);
  const port = buildEngineSide(m, -1);
  group.add(starboard.group, port.group);
  return {
    group,
    rotors: [starboard.rotor, port.rotor],
    coreRotors: [...starboard.coreRotors, ...port.coreRotors],
    parts: [starboard.group, port.group],
  };
}

// ---------------------------------------------------------------------------
// Landing gear
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Lights
// ---------------------------------------------------------------------------

function buildLight(m, parent, position, color, kind = 'nav', glowScale = 0.65) {
  const mat = new THREE.MeshStandardMaterial({
    color: 0x111111,
    emissive: new THREE.Color(color),
    emissiveIntensity: 0.2,
    roughness: 0.25,
    metalness: 0.1,
  });
  const bulb = makeMesh(new THREE.SphereGeometry(0.065, 16, 12), mat, { cast: false, receive: false, noOcclude: true });
  bulb.position.copy(position);
  bulb.renderOrder = 4;
  parent.add(bulb);
  const spriteMat = new THREE.SpriteMaterial({
    map: m.glowTexture,
    color,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const sprite = new THREE.Sprite(spriteMat);
  sprite.position.copy(position);
  sprite.scale.setScalar(glowScale);
  sprite.userData.noOcclude = true;
  parent.add(sprite);
  return { mat, spriteMat, sprite, bulb, kind, baseScale: glowScale };
}

function buildLights(m, parent) {
  const lights = [];
  lights.push(buildLight(m, parent, new THREE.Vector3(2.55, fuselageTopAt(2.55) + 0.06, 0), 0xff4c3e, 'beacon', 0.55));
  lights.push(buildLight(m, parent, new THREE.Vector3(7.7, fuselageBottomAt(7.7) - 0.04, 0), 0xff4c3e, 'beacon', 0.45));
  // navigation lights in the wingtip fairing, ahead of the winglet root
  const navSt = evalWing(WINGLET_Z - 0.12);
  const nav = (side) => new THREE.Vector3(navSt.le - 0.05, navSt.y + 0.02, side * (WINGLET_Z - 0.12));
  // green to starboard (+Z), red to port
  lights.push(buildLight(m, parent, nav(1), 0x49e08b, 'nav', 0.62));
  lights.push(buildLight(m, parent, nav(-1), 0xff4640, 'nav', 0.62));
  lights.push(buildLight(m, parent, new THREE.Vector3(-19.1, 5.55, 0), 0xffffff, 'strobe', 0.6));
  return lights;
}

// ---------------------------------------------------------------------------
// In-flight jet exhaust: two additive plume shells plus drifting white vapor
// particles. Only shown when the scene's flight mix is active.
// ---------------------------------------------------------------------------

function buildJetFlow(m) {
  const group = new THREE.Group();
  group.name = 'jet-exhaust-trails';
  group.visible = false;

  const uniforms = { uTime: { value: 0 }, uStrength: { value: 0 } };
  const plumeMat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: [
      'varying vec3 vN;',
      'varying vec3 vV;',
      'varying vec2 vUv;',
      'void main() {',
      '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
      '  vN = normalize(normalMatrix * normal);',
      '  vV = normalize(-mv.xyz);',
      '  vUv = uv;',
      '  gl_Position = projectionMatrix * mv;',
      '}',
    ].join('\n'),
    fragmentShader: [
      'uniform float uTime;',
      'uniform float uStrength;',
      'varying vec3 vN;',
      'varying vec3 vV;',
      'varying vec2 vUv;',
      'void main() {',
      '  float along = clamp(vUv.y, 0.0, 1.0);',
      '  float start = smoothstep(0.0, 0.055, along);',
      '  float fade = pow(1.0 - along, 1.7);',
      '  float facing = smoothstep(0.0, 0.62, abs(dot(normalize(vN), normalize(vV))));',
      '  float waves = 0.55 + 0.45 * sin(vUv.x * 52.0 + along * 21.0 - uTime * 5.5 + sin(along * 10.0 + uTime) * 1.2);',
      '  float alpha = start * fade * facing * (0.3 + 0.16 * waves) * uStrength;',
      '  vec3 col = mix(vec3(0.88, 0.95, 1.0), vec3(0.99, 1.0, 1.0), waves);',
      '  gl_FragColor = vec4(col, alpha);',
      '  #include <tonemapping_fragment>',
      '  #include <colorspace_fragment>',
      '}',
    ].join('\n'),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.NormalBlending,
  });
  const plumeProfile = [
    [0.64, 3.25],
    [0.8, 2.0],
    [0.92, 0.4],
    [1.04, -1.4],
    [1.24, -3.9],
    [1.58, -7.2],
    [2.15, -11.5],
  ];
  for (const side of [1, -1]) {
    const plume = latheAlongX(plumeProfile, plumeMat, 44);
    plume.position.set(0, ENG_Y, side * ENG_Z + 0);
    plume.frustumCulled = false;
    group.add(plume);
  }

  const COUNT = 300;
  const startX = 3.22;
  const length = 13.0;
  const position = new Float32Array(COUNT * 3);
  const color = new Float32Array(COUNT * 3);
  const parts = [];
  let seed = 0x919c;
  const rnd = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < COUNT; i++) {
    parts.push({
      side: i % 2 === 0 ? 1 : -1,
      t: rnd(),
      speed: lerp(0.26, 0.48, rnd()),
      angle: rnd() * Math.PI * 2,
      radius: 0.16 + Math.pow(rnd(), 0.72) * 0.7,
      wobble: rnd() * Math.PI * 2,
      drift: (rnd() - 0.5) * 0.5,
    });
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(color, 3));
  const particleMat = new THREE.PointsMaterial({
    map: m.glowTexture,
    size: 0.85,
    sizeAttenuation: true,
    vertexColors: true,
    transparent: true,
    opacity: 1.0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
    alphaTest: 0.001,
  });
  const particles = new THREE.Points(geometry, particleMat);
  particles.name = 'jet-vapor-particles';
  particles.frustumCulled = false;
  group.add(particles);
  const baseColor = [0.82, 0.93, 1.0];

  function update(dt, time, strength = 0) {
    const s = clamp(strength);
    group.visible = s > 0.012;
    uniforms.uTime.value = time;
    uniforms.uStrength.value = s;
    if (!group.visible) return;
    for (let i = 0; i < COUNT; i++) {
      const p = parts[i];
      p.t = (p.t + dt * p.speed * (0.66 + 0.55 * s)) % 1;
      const d = p.t;
      const x = startX - d * length;
      const radial =
        p.radius * (1 + d * (0.32 + 0.42 * p.radius)) +
        Math.sin(d * 15 + p.wobble) * 0.06 * d;
      const ang = p.angle + d * 0.55 + Math.sin(d * 8 + p.wobble) * 0.15;
      const i3 = i * 3;
      position[i3] = x;
      position[i3 + 1] = ENG_Y + Math.sin(ang) * radial + d * 0.22;
      position[i3 + 2] =
        p.side * ENG_Z + Math.cos(ang) * radial + Math.sin(d * 6 + p.wobble) * 0.16 * d * p.drift;
      const fade = Math.min(1, d / 0.055) * Math.pow(1 - d, 1.25) * s;
      const twinkle = 0.86 + 0.14 * Math.sin(time * 6.5 + p.wobble);
      const f = fade * twinkle;
      color[i3] = baseColor[0] * f;
      color[i3 + 1] = baseColor[1] * f;
      color[i3 + 2] = baseColor[2] * f;
    }
    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.color.needsUpdate = true;
  }

  return { group, update, particles, plumeMat, uniforms };
}

// ---------------------------------------------------------------------------
// Public factory
// ---------------------------------------------------------------------------

export function createAircraft({ anisotropy = 8 } = {}) {
  const m = buildMaterials(anisotropy);
  m.taxiLight = new THREE.MeshStandardMaterial({
    color: 0xfff2d2,
    emissive: 0xffe3a2,
    emissiveIntensity: 1.2,
    roughness: 0.2,
  });

  const root = new THREE.Group();
  root.name = 'COMAC C919 · procedural model';

  // ---- fuselage: three removable shells sharing one livery map ----------
  const nosePart = new THREE.Group();
  nosePart.name = 'radome-section';
  const noseShell = makeMesh(buildFuselageGeometry(NOSE_X0, L2, 32), m.bodyNose);
  noseShell.name = 'nose-shell';
  nosePart.add(noseShell);
  root.add(nosePart);

  const mainBody = makeMesh(buildFuselageGeometry(TAIL_START_X, NOSE_X0, 72), m.body);
  mainBody.name = 'fuselage-centre-shell';
  root.add(mainBody);

  const tailPart = new THREE.Group();
  tailPart.name = 'tail-section';
  const tailShell = makeMesh(buildFuselageGeometry(BODY_TAIL_X, TAIL_START_X, 46), m.bodyTail);
  tailShell.name = 'tail-cone-shell';
  tailPart.add(tailShell);
  root.add(tailPart);

  // wing-body fairing
  const fairing = makeMesh(buildFairingGeometry(), m.fairing);
  fairing.name = 'wing-body-fairing';
  root.add(fairing);

  // APU exhaust cone at the tail
  const apuGeo = new THREE.CylinderGeometry(0.39, 0.125, 0.56, 36, 1, true);
  apuGeo.rotateZ(-Math.PI / 2);
  const apu = makeMesh(apuGeo, m.heat);
  apu.position.set(-19.11, 5.16, 0);
  apu.name = 'apu-nozzle';
  tailPart.add(apu);
  const apuInner = makeMesh(new THREE.CircleGeometry(0.12, 28), m.inlet, { cast: false });
  apuInner.rotation.y = -Math.PI / 2;
  apuInner.position.set(-19.4, 5.16, 0);
  tailPart.add(apuInner);

  // flight surfaces
  const wings = buildWingGroup(m);
  root.add(wings.group);
  const empennage = buildEmpennage(m);
  root.add(empennage);
  const probes = buildFuselageDetails(root, m);
  nosePart.add(probes);

  // interior systems (hidden outside X-ray / cutaway / exploded views)
  const interior = buildInterior(m);
  interior.visible = false;
  root.add(interior);
  const cabinSlot = interior.userData.cabinSlot;
  const IM = interior.userData.materials.cabin;
  let cabinInfo = { id: null, seatCount: 0, rows: [] };
  function setCabinConfig(id) {
    const cfg = CABIN_CONFIGS.find((c) => c.id === id);
    if (!cfg) return cabinInfo;
    for (const child of [...cabinSlot.children]) {
      cabinSlot.remove(child);
      child.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
      });
    }
    const layout = buildCabinLayout(IM, cfg, fuselageSideZAt);
    cabinSlot.add(layout);
    cabinInfo = { id: cfg.id, seatCount: layout.userData.seatCount, rows: layout.userData.rows };
    return cabinInfo;
  }
  setCabinConfig(DEFAULT_CABIN_CONFIG);

  // Inner lining for the interior view: shares the fuselage UVs, with the
  // cabin windows drawn in and the cockpit panes cut out.
  const linerMat = new THREE.MeshStandardMaterial({
    map: createInteriorLinerTexture(anisotropy, DECK_BULKHEAD_X),
    alphaTest: 0.5,
    side: THREE.BackSide,
    roughness: 0.86,
    metalness: 0.02,
  });
  const LINER_FWD_X = 18.95;
  const liner = makeMesh(buildFuselageGeometry(CABIN_AFT_X - 0.05, LINER_FWD_X, 140, 0.075), linerMat, {
    cast: false,
    receive: false,
  });
  liner.name = 'interior-liner';
  {
    const p = fuselageAt(LINER_FWD_X);
    const cap = makeMesh(new THREE.CircleGeometry(1, 40), linerMat, { cast: false, receive: false });
    cap.scale.set(p.rz - 0.075, p.ry - 0.075, 1);
    cap.rotation.y = Math.PI / 2;
    cap.position.set(LINER_FWD_X, p.cy, 0);
    liner.add(cap);
  }
  liner.visible = false;
  root.add(liner);

  // propulsion
  const engines = buildEngines(m);
  root.add(engines.group);

  // landing gear
  // landing gear: legs on the airframe, bay doors on the skin they close
  m.gearDoor = m.fairing.clone();
  m.gearDoor.side = THREE.DoubleSide;
  m.gearDoorSkin = m.body.clone();
  m.gearDoorSkin.side = THREE.DoubleSide;
  m.gearWell = new THREE.MeshBasicMaterial({ color: 0x05090c });
  const gear = createLandingGear(m, { fairingPoint, fairingAngleAt });
  for (const leg of gear.legs) root.add(leg.root);
  nosePart.add(gear.noseBay.group);
  for (const bay of gear.mainBays) fairing.add(bay.group);

  // navigation lights
  const lights = buildLights(m, root);

  // white jet exhaust trails, shown by the flight environment
  const jetFlow = buildJetFlow(m);
  root.add(jetFlow.group);

  // Clipping plane for the cabin cutaway: removes the near (starboard) shell so the
  // six-abreast cabin and flight deck can be seen from the hero camera.
  const cutPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0.9);
  // Interior view: the crown is lifted off above the window belt, either over
  // the cabin only (flight deck stays closed for the pilot's-eye views) or
  // over the whole fuselage for the plan view.
  const CROWN_CUT_Y = 5.12;
  const crownPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), CROWN_CUT_Y);
  const crownLimit = new THREE.Plane(new THREE.Vector3(1, 0, 0), -(DECK_BULKHEAD_X - 0.06));
  const interiorClipMats = [m.body, m.bodyNose, m.bodyTail, linerMat, IM.partition];
  // the centre wing box and the top of the belly fairing sit just under the
  // cabin floor; trim anything that would show through it
  const underFloorPlanes = [
    new THREE.Plane(new THREE.Vector3(0, -1, 0), CABIN_FLOOR_Y - 0.03),
    new THREE.Plane(new THREE.Vector3(0, 0, 1), -2.05),
    new THREE.Plane(new THREE.Vector3(0, 0, -1), -2.05),
  ];
  const underFloorMats = [m.wing, m.fairing];
  let interiorDeckOpen = false;
  const deckRoof = interior.userData.deck.userData.roof;
  const deckLights = interior.userData.deck.userData.lights;
  function setInteriorDeckOpen(open) {
    interiorDeckOpen = Boolean(open);
    deckRoof.visible = !interiorDeckOpen;
    crownLimit.constant = interiorDeckOpen ? -40 : -(DECK_BULKHEAD_X - 0.06);
  }
  const bodyMats = [m.body, m.bodyNose, m.bodyTail, m.gearDoorSkin];
  const clipMats = [...bodyMats, m.fairing];
  const clipSides = new Map(clipMats.map((mat) => [mat, mat.side]));
  const ghostCandidates = new Set([
    m.body,
    m.bodyNose,
    m.bodyTail,
    m.fairing,
    m.gearDoor,
    m.gearDoorSkin,
    m.wing,
    m.winglet,
    m.fin,
    m.nacelle,
    m.nacelleAccent,
    m.pod,
    m.heat,
    m.inlet,
    m.antenna,
  ]);
  const xrayHiddenMats = new Set([m.finDecal, m.nacelleLabel, m.line]);
  const ghosted = [];
  const hiddenByXray = [];

  // component groups pulled apart by the exploded view
  const explodeParts = [
    { object: nosePart, base: nosePart.position.clone(), offset: new THREE.Vector3(4.5, 0.15, 0) },
    { object: tailPart, base: tailPart.position.clone(), offset: new THREE.Vector3(-4.2, 0, 0) },
    { object: empennage, base: empennage.position.clone(), offset: new THREE.Vector3(-4.2, 1.05, 0) },
    {
      object: wings.starboard,
      base: wings.starboard.position.clone(),
      offset: new THREE.Vector3(0.45, -0.2, 4.9),
    },
    { object: wings.port, base: wings.port.position.clone(), offset: new THREE.Vector3(0.45, -0.2, -4.9) },
    { object: fairing, base: fairing.position.clone(), offset: new THREE.Vector3(0, -2.35, 0) },
    {
      object: engines.parts[0],
      base: engines.parts[0].position.clone(),
      offset: new THREE.Vector3(1.45, -1.9, 3.5),
    },
    {
      object: engines.parts[1],
      base: engines.parts[1].position.clone(),
      offset: new THREE.Vector3(1.45, -1.9, -3.5),
    },
  ];

  // state
  const state = {
    livery: 'comac',
    gear: 0,
    gearTarget: 0,
    airborne: 0,
    fanSpeed: 2.0,
    power: 0.35,
    time: 0,
    inspect: 'exterior',
    explode: 0,
  };

  function setLivery(id) {
    if (!LIVERIES_BY_ID[id]) return;
    state.livery = id;
    const look = LIVERY_LOOK[id];
    for (const mat of bodyMats) {
      mat.map = m.fuselageTextures[id];
      mat.needsUpdate = true;
    }
    m.finDecal.map = m.finDecalTextures[id];
    m.finDecal.needsUpdate = true;
    m.fin.color.set(look.fin);
    m.winglet.color.set(look.winglet);
    m.nacelleAccent.color.set(look.nacelleAccent);
    m.fairing.color.set(look.fairing);
    m.gearDoor.color.set(look.fairing);
  }

  function applyGearVisual() {
    const ex = easeInOut(clamp(state.explode));
    gear.set(state.gear, state.airborne);
    gear.nose.root.position.set(0.8 * ex, -2.2 * ex, 0);
    for (const leg of gear.mains) leg.root.position.set(0.5 * ex, -2.05 * ex, leg.side * 2.15 * ex);
  }

  function restoreInspectVisuals() {
    liner.visible = false;
    for (const mat of [...interiorClipMats, ...underFloorMats]) {
      mat.clippingPlanes = [];
      mat.clipIntersection = false;
      mat.needsUpdate = true;
    }
    interior.traverse((o) => {
      if (o.userData.ceiling || o.userData.structure) o.visible = true;
    });
    for (const entry of ghosted) entry.mesh.material = entry.mat;
    ghosted.length = 0;
    for (const obj of hiddenByXray) obj.visible = true;
    hiddenByXray.length = 0;
    for (const mat of clipMats) {
      mat.clippingPlanes = [];
      mat.side = clipSides.get(mat);
      mat.needsUpdate = true;
    }
    mainBody.visible = true;
    interior.visible = false;
    for (const l of lights) {
      l.bulb.visible = true;
      l.sprite.visible = true;
    }
  }

  function isInsideInterior(obj) {
    let o = obj;
    while (o) {
      if (o === interior) return true;
      o = o.parent;
    }
    return false;
  }

  function setInspectMode(mode = 'exterior') {
    restoreInspectVisuals();
    if (mode === 'engine') {
      root.visible = false;
      state.inspect = mode;
      return;
    }
    root.visible = true;
    state.inspect = mode;
    const wantsInterior = mode === 'xray' || mode === 'cutaway' || mode === 'exploded' || mode === 'interior';
    interior.visible = wantsInterior;

    const deckLit = mode === 'interior' ? 1 : mode === 'cutaway' ? 0.6 : 0;
    for (const l of deckLights) l.light.intensity = l.level * deckLit;

    if (mode === 'interior') {
      liner.visible = true;
      interior.traverse((o) => {
        if (o.userData.ceiling || o.userData.structure) o.visible = false;
      });
      setInteriorDeckOpen(interiorDeckOpen);
      for (const mat of interiorClipMats) {
        mat.clippingPlanes = [crownPlane, crownLimit];
        mat.clipIntersection = true;
        mat.needsUpdate = true;
      }
      for (const mat of underFloorMats) {
        mat.clippingPlanes = underFloorPlanes;
        mat.clipIntersection = true;
        mat.needsUpdate = true;
      }
      return;
    }

    if (mode === 'xray') {
      root.traverse((obj) => {
        if (!obj.isMesh || isInsideInterior(obj)) return;
        const mat = obj.material;
        if (xrayHiddenMats.has(mat)) {
          obj.visible = false;
          hiddenByXray.push(obj);
        } else if (ghostCandidates.has(mat)) {
          ghosted.push({ mesh: obj, mat });
          obj.material = m.xray;
        }
      });
      for (const l of lights) {
        l.bulb.visible = false;
        l.sprite.visible = false;
      }
    } else if (mode === 'cutaway') {
      for (const mat of clipMats) {
        mat.clippingPlanes = [cutPlane];
        mat.side = THREE.DoubleSide;
        mat.needsUpdate = true;
      }
    } else if (mode === 'exploded') {
      mainBody.visible = false;
      for (const l of lights) {
        l.bulb.visible = false;
        l.sprite.visible = false;
      }
    }
  }

  function setExplode(amount) {
    state.explode = clamp(amount);
    const e = easeInOut(state.explode);
    for (const part of explodeParts) {
      part.object.position.copy(part.base).addScaledVector(part.offset, e);
    }
    applyGearVisual();
  }

  // ---- flight controls -------------------------------------------------------
  // `command` is what the crew asks for; `ctl` is where the actuators have got
  // to. Flaps and slats run at a few degrees per second, the primary surfaces
  // follow the stick almost at once.
  const command = { flaps: 0, speedbrake: 0, roll: 0, pitch: 0, yaw: 0 };
  const ctl = { flap: 0, slat: 0, speedbrake: 0, roll: 0, pitch: 0, yaw: 0 };
  const tailControls = empennage.userData.controls;
  const deckLevers = interior.userData.deck.userData.levers;
  const RAD = Math.PI / 180;

  function applyControls() {
    const fk = ctl.flap / FLAP_FULL;
    const sk = ctl.slat / SLAT_FULL;
    for (const w of wings.controls) {
      for (const f of w.flaps) {
        // Fowler motion: the flap runs aft on its tracks first, then rotates
        const travel = f.chord * 0.5 * (1 - (1 - fk) * (1 - fk));
        const drop = f.chord * (0.05 * fk + 0.09 * fk * fk);
        setHinge(f.pivot, ctl.flap * RAD, -travel, -drop, 0);
      }
      for (const sl of w.slats) {
        setHinge(sl.pivot, -ctl.slat * 0.8 * RAD, sl.chord * 0.07 * sk, -sl.chord * 0.042 * sk, 0);
      }
      // the down-going wing's spoilers help the aileron roll the aircraft
      const rollAssist = Math.max(0, w.side * ctl.roll) * 30;
      for (const sp of w.spoilers) {
        const up = sp.ground ? ctl.speedbrake * 48 : Math.max(ctl.speedbrake * 34, rollAssist);
        setHinge(sp.pivot, -up * RAD);
      }
      // ailerons droop a little with the flaps
      setHinge(w.aileron, (-w.side * ctl.roll * 22 + 5 * fk) * RAD);
    }
    const elev = -ctl.pitch * (ctl.pitch > 0 ? 26 : 17) * RAD;
    for (const e of tailControls.elevators) setHinge(e, elev);
    setHinge(tailControls.rudder, ctl.yaw * 28 * RAD);

    // the same commands move the levers in the flight deck
    deckLevers.stick.rotation.set(ctl.roll * 0.3, 0, ctl.pitch * 0.3);
    deckLevers.flap.position.x = -(ctl.flap / FLAP_FULL) * 4 * deckLevers.detentPitch;
    deckLevers.speedbrake.position.x = -ctl.speedbrake * 4 * deckLevers.detentPitch;
    deckLevers.gear.position.copy(deckLevers.gearTravel).multiplyScalar(state.gearTarget);
  }

  function setControls(next = {}) {
    if (next.flaps !== undefined) command.flaps = Math.round(clamp(next.flaps, 0, FLAP_DETENTS.length - 1));
    if (next.speedbrake !== undefined) command.speedbrake = clamp(next.speedbrake);
    if (next.roll !== undefined) command.roll = clamp(next.roll, -1, 1);
    if (next.pitch !== undefined) command.pitch = clamp(next.pitch, -1, 1);
    if (next.yaw !== undefined) command.yaw = clamp(next.yaw, -1, 1);
  }

  function updateControls(dt, rate = 1) {
    const detent = FLAP_DETENTS[command.flaps];
    ctl.flap = approach(ctl.flap, detent.flap, dt * 7.5 * rate);
    ctl.slat = approach(ctl.slat, detent.slat, dt * 7.5 * rate);
    ctl.speedbrake = approach(ctl.speedbrake, command.speedbrake, dt * 1.7 * rate);
    ctl.roll = approach(ctl.roll, command.roll, dt * 3.4);
    ctl.pitch = approach(ctl.pitch, command.pitch, dt * 3.4);
    ctl.yaw = approach(ctl.yaw, command.yaw, dt * 2.8);
    applyControls();
  }

  // a full gear cycle — doors, travel, doors — takes about seven seconds
  const GEAR_CYCLE_S = 7;

  function update(dt, time, { fanSpeed, power, gearTarget, jetStrength, airborne, motionRate = 1 } = {}) {
    state.time = time;
    updateControls(dt, motionRate);
    if (gearTarget !== undefined) state.gearTarget = gearTarget;
    if (airborne !== undefined) state.airborne = clamp(airborne);
    state.gear = approach(state.gear, state.gearTarget, (dt / GEAR_CYCLE_S) * motionRate);
    applyGearVisual();

    if (fanSpeed !== undefined) state.fanSpeed += (fanSpeed - state.fanSpeed) * Math.min(1, dt * 2.2);
    if (power !== undefined) state.power += (power - state.power) * Math.min(1, dt * 2.2);
    for (const rotor of engines.rotors) rotor.rotation.x -= state.fanSpeed * dt;
    for (const rotor of engines.coreRotors) {
      rotor.rotation.x -= state.fanSpeed * (rotor.userData.spin || 0.6) * dt;
    }

    const powerLevel = state.power;
    const beacon =
      (Math.pow(Math.max(0, Math.sin(time * Math.PI * 2 * 1.1)), 14) +
        0.55 * Math.pow(Math.max(0, Math.sin(time * Math.PI * 2 * 1.1 - 1.6)), 22)) *
      (0.55 + 0.45 * powerLevel);
    const phase = (time * 0.82) % 1;
    const strobe = (phase < 0.045 ? 1 : phase > 0.13 && phase < 0.17 ? 0.6 : 0) * (0.25 + 0.75 * powerLevel);
    for (let i = 0; i < lights.length; i++) {
      const l = lights[i];
      let intensity = 0.4;
      if (l.kind === 'beacon') intensity = 0.22 + 3.1 * beacon;
      else if (l.kind === 'strobe') intensity = 0.12 + 4.2 * strobe;
      else intensity = 0.55 + 1.45 * powerLevel;
      l.mat.emissiveIntensity = intensity;
      l.spriteMat.opacity = Math.min(0.95, intensity * 0.24);
      const sc = l.baseScale * (0.75 + intensity * 0.1);
      l.sprite.scale.setScalar(sc);
    }
    if (jetStrength !== undefined) jetFlow.update(dt, time, jetStrength);
  }

  setLivery('comac');
  applyGearVisual();
  setInspectMode('exterior');
  setExplode(0);
  update(0.016, 0, { fanSpeed: 2.0, power: 0.35, gearTarget: 0 });

  return {
    root,
    materials: m,
    gear,
    rotors: engines.rotors,
    coreRotors: engines.coreRotors,
    jetFlow,
    lights,
    state,
    setLivery,
    setInspectMode,
    setExplode,
    update,
    setCabinConfig,
    getCabinInfo: () => cabinInfo,
    setInteriorDeckOpen,
    getInteriorDeckOpen: () => interiorDeckOpen,
    deckAnchors: interior.userData.deck.userData.anchors,
    parts: { nosePart, tailPart, empennage, fairing, wings, engines, mainBody, interior, liner },
    setControls,
    getControls: () => ({ command: { ...command }, actual: { ...ctl } }),
    setGearTarget(v) {
      state.gearTarget = clamp(v);
    },
    getGear: () => state.gear,
  };
}
