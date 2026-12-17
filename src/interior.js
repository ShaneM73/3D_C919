import * as THREE from 'three';
import { FLOOR_Y } from './fuselage.js';
import { CABIN_DOORS } from './textures.js';

// ---------------------------------------------------------------------------
// C919 interior: passenger cabin layouts and the flight deck.
//
// Aircraft coordinates (metres): X = nose(+)/tail(-), Y = up, Z = port(+).
// Cabin geometry follows the published section (3.96 m × 4.166 m fuselage,
// ~3.9 m × 2.25 m cabin), the door/exit stations drawn on the livery and the
// seat counts and pitches from COMAC's cabin-layout slide. Galley, lavatory
// and flight-deck furniture sizes are representative, not drawings.
// ---------------------------------------------------------------------------

// Cabin and flight deck share one floor level (door sill 3.46 m above ground).
export const CABIN_FLOOR_Y = FLOOR_Y;
export const DECK_FLOOR_Y = FLOOR_Y;
// flight-deck rear wall, a lavatory's depth ahead of the forward doors
export const DECK_BULKHEAD_X = 15.9;
// rear pressure bulkhead, behind the aft galley
export const CABIN_AFT_X = -12.66;
const IN = 0.0254;

// door/exit stations (centre x, opening width) shared with the livery artwork
const doorById = (id) => CABIN_DOORS.find((d) => d.id === id);
const FWD_DOOR = doorById('fwd');
const AFT_DOOR = doorById('aft');
const OVERWING_EXITS = [doorById('exit1'), doorById('exit2')];
// two lavatories just ahead of the aft doors, galley behind them
const AFT_LAV = { x0: AFT_DOOR.x + AFT_DOOR.w / 2 + 0.06, x1: AFT_DOOR.x + AFT_DOOR.w / 2 + 1.0 };
const AFT_GALLEY = { x0: CABIN_AFT_X + 0.06, x1: AFT_DOOR.x - AFT_DOOR.w / 2 - 0.1 };

const tmpObj = new THREE.Object3D();

function mesh(geo, mat) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = false;
  m.receiveShadow = false;
  m.userData.noOcclude = true;
  return m;
}

function box(parent, mat, [w, h, d], [x, y, z], rotZ = 0, rotY = 0) {
  const m = mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.rotation.set(0, rotY, rotZ);
  parent.add(m);
  return m;
}

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// ---------------------------------------------------------------------------
// Materials
// ---------------------------------------------------------------------------

export function createInteriorMaterials() {
  const std = (color, rough = 0.7, metal = 0.05, extra = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  return {
    carpet: std(0x34465e, 0.95, 0, { emissive: 0x0c1520, emissiveIntensity: 0.4 }),
    aisleCarpet: std(0x4f6684, 0.95, 0, { emissive: 0x101c2a, emissiveIntensity: 0.4 }),
    seatY: std(0x27518f, 0.82, 0, { emissive: 0x0b1f3d, emissiveIntensity: 0.45 }),
    seatJ: std(0x7b5a45, 0.55, 0.05, { emissive: 0x2a1a10, emissiveIntensity: 0.35 }),
    headrest: std(0xece6d6, 0.8, 0, { emissive: 0x302c22, emissiveIntensity: 0.3 }),
    seatFrame: std(0x8e979f, 0.42, 0.6),
    armrest: std(0x3b4148, 0.6, 0.2),
    galley: std(0xd3d7da, 0.34, 0.55, { emissive: 0x202428, emissiveIntensity: 0.3 }),
    galleyPanel: std(0xeeeeea, 0.6, 0.05, { emissive: 0x2a2a28, emissiveIntensity: 0.3 }),
    trolley: std(0xaeb5bb, 0.4, 0.6),
    lav: std(0xf2f1ec, 0.55, 0.02, { emissive: 0x2c2b28, emissiveIntensity: 0.3 }),
    lavDoor: std(0xc9c4b8, 0.6, 0.02),
    partition: std(0xe5e1d8, 0.7, 0.02, { emissive: 0x29271f, emissiveIntensity: 0.3 }),
    curtain: std(0x22344f, 0.9, 0),
    exitStrip: new THREE.MeshBasicMaterial({ color: 0xf0b545, toneMapped: false }),
    doorStrip: new THREE.MeshBasicMaterial({ color: 0xe0574f, toneMapped: false }),
    // flight deck
    deckFloor: std(0x3a3f44, 0.95, 0.02),
    panel: std(0x3a352f, 0.62, 0.2),
    pedestal: std(0x2a2c2f, 0.6, 0.25),
    leverWhite: std(0xe4e4e0, 0.45, 0.05, { emissive: 0x2a2a28, emissiveIntensity: 0.3 }),
    cutoff: std(0xc8231e, 0.45, 0.05, { emissive: 0x3a0806, emissiveIntensity: 0.4 }),
    coaming: std(0x16191c, 0.95, 0.05),
    panelLight: std(0x3a434b, 0.58, 0.25),
    console: std(0x2f363d, 0.6, 0.22),
    pilotSeat: std(0x3d434a, 0.72, 0.05, { emissive: 0x111417, emissiveIntensity: 0.4 }),
    seatCream: std(0xd9ccb4, 0.6, 0.02, { emissive: 0x2e2a22, emissiveIntensity: 0.35 }),
    pilotSheep: std(0xc9c6bf, 0.98, 0, { emissive: 0x28272a, emissiveIntensity: 0.3 }),
    consoleLight: std(0x9da3a7, 0.6, 0.22, { emissive: 0x15181a, emissiveIntensity: 0.3 }),
    metal: std(0x9aa4ab, 0.35, 0.8),
    black: std(0x111417, 0.5, 0.2),
    grip: std(0x1a1d21, 0.65, 0.1),
    warning: new THREE.MeshBasicMaterial({ color: 0xff3b30, toneMapped: false }),
    caution: new THREE.MeshBasicMaterial({ color: 0xffb020, toneMapped: false }),
    hudGlass: new THREE.MeshPhysicalMaterial({
      color: 0x9fe8c8,
      roughness: 0.05,
      metalness: 0,
      transmission: 0,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  };
}

// ---------------------------------------------------------------------------
// Passenger seats (instanced)
// ---------------------------------------------------------------------------

class SeatBatch {
  constructor() {
    this.parts = new Map();
  }
  add(key, geo, mat, matrix) {
    if (!this.parts.has(key)) this.parts.set(key, { geo, mat, matrices: [] });
    this.parts.get(key).matrices.push(matrix.clone());
  }
  build(parent) {
    for (const { geo, mat, matrices } of this.parts.values()) {
      const inst = new THREE.InstancedMesh(geo, mat, matrices.length);
      matrices.forEach((m, i) => inst.setMatrixAt(i, m));
      inst.instanceMatrix.needsUpdate = true;
      inst.computeBoundingSphere();
      inst.castShadow = false;
      inst.receiveShadow = false;
      inst.userData.noOcclude = true;
      parent.add(inst);
    }
  }
}

function place(x, y, z, rotZ = 0) {
  tmpObj.position.set(x, y, z);
  tmpObj.rotation.set(0, 0, rotZ);
  tmpObj.scale.set(1, 1, 1);
  tmpObj.updateMatrix();
  return tmpObj.matrix;
}

const SEAT_STYLE = {
  economy: { depth: 0.46, cushionY: 0.43, cushionT: 0.1, backH: 0.74, backT: 0.08, tilt: 0.2, arm: 0.05 },
  business: { depth: 0.56, cushionY: 0.44, cushionT: 0.14, backH: 0.86, backT: 0.12, tilt: 0.24, arm: 0.12 },
};

function geoCache() {
  const cache = new Map();
  return (key, make) => {
    if (!cache.has(key)) cache.set(key, make());
    return cache.get(key);
  };
}

// One seat block (pair or triple) on one side of the aisle.
function addSeatBlock(batch, geo, I, kind, xr, widths, zInner, side) {
  const st = SEAT_STYLE[kind];
  const f = CABIN_FLOOR_Y;
  const seatMat = kind === 'business' ? I.seatJ : I.seatY;
  let z = zInner + st.arm;
  const armZs = [zInner + st.arm / 2];
  const centers = [];
  for (const w of widths) {
    const zc = z + w / 2;
    centers.push(zc);
    z += w + st.arm;
    armZs.push(z - st.arm / 2);
  }
  const s = side;
  for (let i = 0; i < widths.length; i++) {
    const w = widths[i];
    const zc = s * centers[i];
    const key = `${kind}-${w.toFixed(3)}`;
    const cushion = geo(`c-${key}`, () => new THREE.BoxGeometry(st.depth, st.cushionT, w));
    batch.add(`c-${key}`, cushion, seatMat, place(xr, f + st.cushionY, zc));
    const back = geo(`b-${key}`, () => new THREE.BoxGeometry(st.backT, st.backH, w));
    const px = xr - st.depth / 2;
    const py = f + st.cushionY + st.cushionT / 2;
    batch.add(
      `b-${key}`,
      back,
      seatMat,
      place(px - Math.sin(st.tilt) * st.backH * 0.5 - st.backT / 2, py + Math.cos(st.tilt) * st.backH * 0.5, zc, st.tilt)
    );
    const head = geo(`h-${key}`, () => new THREE.BoxGeometry(st.backT + 0.012, 0.2, w * 0.84));
    batch.add(
      `h-${key}`,
      head,
      I.headrest,
      place(px - Math.sin(st.tilt) * (st.backH - 0.12) - st.backT / 2 + 0.004, py + Math.cos(st.tilt) * (st.backH - 0.12), zc, st.tilt)
    );
  }
  const armGeo = geo(`arm-${kind}`, () =>
    new THREE.BoxGeometry(st.depth * 0.9, 0.05, st.arm * (kind === 'business' ? 0.9 : 1))
  );
  for (const az of armZs) batch.add(`arm-${kind}`, armGeo, I.armrest, place(xr - 0.02, f + 0.64, s * az));
  // seat frame / legs under the block
  const span = armZs[armZs.length - 1] - armZs[0];
  const legGeo = geo(`leg-${kind}-${span.toFixed(2)}`, () => new THREE.BoxGeometry(st.depth * 0.7, 0.05, span));
  batch.add(
    `leg-${kind}-${span.toFixed(2)}`,
    legGeo,
    I.seatFrame,
    place(xr, f + 0.2, s * (armZs[0] + span / 2))
  );
  return armZs[armZs.length - 1];
}

// ---------------------------------------------------------------------------
// Cabin layout
// ---------------------------------------------------------------------------

// sideZ(x, y): fuselage half-width at that station and height
export function buildCabinLayout(I, config, sideZ) {
  const g = new THREE.Group();
  g.name = `cabin-layout-${config.id}`;
  const f = CABIN_FLOOR_Y;
  const batch = new SeatBatch();
  const geo = geoCache();
  const wallAt = (x, y = f + 0.64) => sideZ(x, y) - 0.08;
  const rows = [];
  let seatCount = 0;

  // ---- floor carpet following the fuselage width -------------------------
  {
    const xs = [];
    for (let x = DECK_BULKHEAD_X; x >= CABIN_AFT_X; x -= 0.25) xs.push(x);
    xs.push(CABIN_AFT_X);
    const pos = [];
    const idx = [];
    xs.forEach((x, i) => {
      const hw = sideZ(x, f + 0.02) - 0.03;
      pos.push(x, f, -hw, x, f, hw);
      if (i > 0) {
        const a = (i - 1) * 2;
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    });
    const fg = new THREE.BufferGeometry();
    fg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    fg.setIndex(idx);
    fg.computeVertexNormals();
    const floor = mesh(fg, I.carpet);
    floor.name = 'cabin-floor';
    g.add(floor);
    // fix winding so the carpet faces up
    if (fg.attributes.normal.getY(0) < 0) {
      fg.setIndex(idx.map((v, i) => idx[i - (i % 3) + [0, 2, 1][i % 3]]));
      fg.computeVertexNormals();
    }
  }

  // ---- forward galley (starboard) and lavatory (port) --------------------
  const fx0 = FWD_DOOR.x + FWD_DOOR.w / 2 + 0.04;
  const fx1 = DECK_BULKHEAD_X - 0.04;
  {
    // galley on the starboard side (+Z), lavatory to port, as on the aircraft
    const zOut = Math.min(wallAt((fx0 + fx1) / 2, f + 1.0), 1.75);
    const zIn = 0.42;
    const w = Math.abs(zOut - zIn);
    const depth = fx1 - fx0;
    box(g, I.galleyPanel, [depth, 2.0, w], [(fx0 + fx1) / 2, f + 1.0, (zOut + zIn) / 2]);
    // counter, trolley bays and oven fronts face aft (towards the door)
    box(g, I.galley, [0.02, 0.06, w - 0.06], [fx0 - 0.005, f + 1.02, (zOut + zIn) / 2]);
    for (let k = 0; k < 2; k++) {
      const zc = zIn + 0.24 + k * 0.42;
      if (Math.abs(zc) > Math.abs(zOut) - 0.2) continue;
      box(g, I.trolley, [0.03, 0.95, 0.36], [fx0 - 0.012, f + 0.5, zc]);
    }
    for (let k = 0; k < 3; k++) {
      const zc = zIn + 0.2 + k * 0.38;
      if (Math.abs(zc) > Math.abs(zOut) - 0.15) continue;
      box(g, I.galley, [0.025, 0.32, 0.32], [fx0 - 0.01, f + 1.45, zc]);
    }
    const lavOut = Math.min(wallAt((fx0 + fx1) / 2, f + 1.0), 1.6);
    box(g, I.lav, [depth, 2.0, lavOut - 0.42], [(fx0 + fx1) / 2, f + 1.0, -(lavOut + 0.42) / 2]);
    box(g, I.lavDoor, [0.02, 1.8, 0.56], [fx0 - 0.005, f + 0.92, -(0.42 + 0.34)]);
  }

  // ---- seat rows -----------------------------------------------------------
  const yWidths = [18 * IN, 18.5 * IN, 18 * IN]; // aisle, (wider) middle, window
  const jWidths = [21 * IN, 21 * IN];
  let front = FWD_DOOR.x - FWD_DOOR.w / 2 - 0.22; // first seat front edge
  let rowNum = 1;
  const addRow = (kind, xr) => {
    const st = SEAT_STYLE[kind];
    const widths = kind === 'business' ? jWidths : yWidths;
    const blockW = widths.reduce((a, b) => a + b, 0) + st.arm * (widths.length + 1);
    let zInner = kind === 'business' ? 0.33 : 0.25;
    // keep window seats clear of the sidewall where the tail narrows
    const room = wallAt(xr - 0.25) - (zInner + blockW);
    if (room < 0) zInner = Math.max(0.19, zInner + room);
    for (const side of [1, -1]) addSeatBlock(batch, geo, I, kind, xr, widths, zInner, side);
    rows.push({ num: rowNum, kind, x: xr });
    rowNum += 1;
    seatCount += widths.length * 2;
  };

  if (config.business) {
    const p = config.business.pitch * IN;
    const depth = SEAT_STYLE.business.depth;
    for (let r = 0; r < config.business.rows; r++) {
      addRow('business', front - depth / 2);
      front -= p;
    }
    // class divider: half-height partitions either side of the aisle
    const dx = front + p - depth - 0.32;
    for (const s of [1, -1]) {
      const zo = Math.min(wallAt(dx), 1.8);
      box(g, I.partition, [0.05, 1.25, zo - 0.42], [dx, f + 0.63, s * ((zo + 0.42) / 2)]);
    }
    front = dx - 0.3;
    rowNum = 31; // airline convention: economy numbering restarts
  }

  const yp = config.economy.pitch * IN;
  const yd = SEAT_STYLE.economy.depth;
  const backReach = 0.36;
  for (let r = 0; r < config.economy.rows; r++) {
    let xr = front - yd / 2;
    // keep each overwing exit opening clear of seat backs
    // (a ≥ 13 in / 0.33 m passage lined up with the exit, as Type III
    // exits require)
    for (const e of OVERWING_EXITS) {
      const pFront = e.x + 0.18;
      const pBack = e.x - 0.18;
      const seatFront = xr + yd / 2;
      const seatBack = xr - yd / 2 - backReach;
      if (seatFront > pBack && seatBack < pFront) xr = pBack - yd / 2;
    }
    addRow('economy', xr);
    front = xr + yd / 2 - yp;
  }
  const lastBack = rows[rows.length - 1].x - yd / 2 - backReach;

  // amber escape-path strips across to each overwing exit
  for (const e of OVERWING_EXITS) {
    for (const s of [1, -1]) {
      const zo = wallAt(e.x, f + 0.05);
      box(g, I.exitStrip, [0.05, 0.006, zo - 0.25], [e.x, f + 0.006, s * ((zo + 0.25) / 2)]);
    }
  }
  // red markers at the four floor-level doors
  for (const d of [FWD_DOOR, AFT_DOOR]) {
    for (const s of [1, -1]) {
      const zo = wallAt(d.x, f + 0.05);
      box(g, I.doorStrip, [d.w, 0.006, 0.05], [d.x, f + 0.006, s * (zo - 0.04)]);
    }
  }

  // ---- aft lavatories, galley and pressure bulkhead -----------------------
  for (const s of [1, -1]) {
    const xm = (AFT_LAV.x0 + AFT_LAV.x1) / 2;
    const zo = Math.min(wallAt(xm, f + 1.0), 1.65);
    const lav = box(g, I.lav, [AFT_LAV.x1 - AFT_LAV.x0, 2.0, zo - 0.4], [xm, f + 1.0, s * ((zo + 0.4) / 2)]);
    lav.name = 'aft-lavatory';
    box(g, I.lavDoor, [0.02, 1.8, 0.52], [AFT_LAV.x1 + 0.005, f + 0.92, s * (0.4 + 0.34)]);
  }
  {
    const xm = (AFT_GALLEY.x0 + AFT_GALLEY.x1) / 2;
    const zo = sideZ(xm, f + 0.9) - 0.12;
    box(g, I.galleyPanel, [AFT_GALLEY.x1 - AFT_GALLEY.x0, 1.85, zo * 2], [xm, f + 0.93, 0]);
    box(g, I.galley, [0.02, 0.06, zo * 2 - 0.1], [AFT_GALLEY.x1 + 0.005, f + 1.0, 0]);
    for (let k = -2; k <= 2; k++) {
      if (Math.abs(k * 0.4) > zo - 0.25) continue;
      box(g, I.trolley, [0.03, 0.95, 0.34], [AFT_GALLEY.x1 + 0.012, f + 0.5, k * 0.4]);
    }
  }

  batch.build(g);
  g.userData.seatCount = seatCount;
  g.userData.rows = rows;
  g.userData.lastRowBack = lastBack;
  return g;
}

// Flat bulkhead filling the fuselage section at one station, between the
// floor and a ceiling height, optionally with a doorway.
export function buildBulkhead(mat, x, sideZ, cy, ry, rz, { floor, top, door = null, thickness = 0.06 }) {
  const shape = new THREE.Shape();
  const steps = 40;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const y = floor + ((top - floor) * i) / steps;
    pts.push([sideZ(x, y) - 0.04, y]);
  }
  shape.moveTo(-pts[0][0], floor);
  for (const [z, y] of pts) shape.lineTo(z, y);
  for (let i = pts.length - 1; i >= 0; i--) shape.lineTo(-pts[i][0], pts[i][1]);
  shape.closePath();
  if (door) {
    const h = new THREE.Path();
    h.moveTo(-door.w / 2, floor + 0.001);
    h.lineTo(door.w / 2, floor + 0.001);
    h.lineTo(door.w / 2, floor + door.h);
    h.lineTo(-door.w / 2, floor + door.h);
    h.closePath();
    shape.holes.push(h);
  }
  const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
  // shape space: X = aircraft Z, Y = up, extrude along +Z → map to aircraft X
  geo.rotateY(Math.PI / 2);
  geo.translate(x - thickness / 2, 0, 0);
  return mesh(geo, mat);
}

