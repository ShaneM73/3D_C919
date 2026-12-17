import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// ---------------------------------------------------------------------------
// C919 interior: passenger cabin layouts and the flight deck.
//
// Aircraft coordinates (metres): X = nose(+)/tail(-), Y = up, Z = port(+).
// Cabin geometry follows the published section (3.96 m × 4.166 m fuselage,
// ~3.9 m × 2.25 m cabin), the door/exit stations drawn on the livery and the
// seat counts and pitches from COMAC's cabin-layout slide. Galley, lavatory
// and flight-deck furniture sizes are representative, not drawings.
// ---------------------------------------------------------------------------

export const CABIN_FLOOR_Y = 3.32;
export const DECK_FLOOR_Y = 3.5;
export const DECK_BULKHEAD_X = 15.05;
export const CABIN_AFT_X = -14.78;
const IN = 0.0254;

// door/exit stations (centre x, opening width) shared with the livery artwork
const FWD_DOOR = { x: 13.45, w: 0.98 };
const AFT_DOOR = { x: -13.45, w: 0.84 };
const OVERWING_EXITS = [
  { x: 2.05, w: 0.52 },
  { x: -0.65, w: 0.52 },
];
const AFT_LAV = { x0: -12.02, x1: -11.04 };
const AFT_GALLEY = { x0: -14.72, x1: -13.96 };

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
    const zOut = -Math.min(wallAt((fx0 + fx1) / 2, f + 1.0), 1.75);
    const zIn = -0.42;
    const w = Math.abs(zOut - zIn);
    const depth = fx1 - fx0;
    box(g, I.galleyPanel, [depth, 2.0, w], [(fx0 + fx1) / 2, f + 1.0, (zOut + zIn) / 2]);
    // counter, trolley bays and oven fronts face aft (towards the door)
    box(g, I.galley, [0.02, 0.06, w - 0.06], [fx0 - 0.005, f + 1.02, (zOut + zIn) / 2]);
    for (let k = 0; k < 2; k++) {
      const zc = zIn - 0.24 - k * 0.42;
      if (Math.abs(zc) > Math.abs(zOut) - 0.2) continue;
      box(g, I.trolley, [0.03, 0.95, 0.36], [fx0 - 0.012, f + 0.5, zc]);
    }
    for (let k = 0; k < 3; k++) {
      const zc = zIn - 0.2 - k * 0.38;
      if (Math.abs(zc) > Math.abs(zOut) - 0.15) continue;
      box(g, I.galley, [0.025, 0.32, 0.32], [fx0 - 0.01, f + 1.45, zc]);
    }
    const lavOut = Math.min(wallAt((fx0 + fx1) / 2, f + 1.0), 1.6);
    box(g, I.lav, [depth, 2.0, lavOut - 0.42], [(fx0 + fx1) / 2, f + 1.0, (lavOut + 0.42) / 2]);
    box(g, I.lavDoor, [0.02, 1.8, 0.56], [fx0 - 0.005, f + 0.92, 0.42 + 0.34]);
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
    front = dx - 0.12;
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

// ---------------------------------------------------------------------------
// Flight-deck display artwork
// ---------------------------------------------------------------------------

function drawBezel(ctx, w, h) {
  ctx.fillStyle = '#05080b';
  ctx.fillRect(0, 0, w, h);
}

function pfdTexture() {
  return canvasTex(512, 320, (ctx, w, h) => {
    drawBezel(ctx, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    // attitude: sky over ground, slight right bank
    ctx.save();
    ctx.beginPath();
    ctx.rect(w * 0.22, h * 0.12, w * 0.56, h * 0.76);
    ctx.clip();
    ctx.translate(cx, cy + 10);
    ctx.rotate(-0.08);
    ctx.fillStyle = '#2b78c8';
    ctx.fillRect(-400, -400, 800, 400);
    ctx.fillStyle = '#7a4b25';
    ctx.fillRect(-400, 0, 800, 400);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-400, 0);
    ctx.lineTo(400, 0);
    for (const p of [-40, -20, 20, 40]) {
      ctx.moveTo(-30, p);
      ctx.lineTo(30, p);
    }
    ctx.stroke();
    ctx.restore();
    // aircraft symbol + flight director
    ctx.strokeStyle = '#ffd400';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx - 70, cy);
    ctx.lineTo(cx - 25, cy);
    ctx.moveTo(cx + 25, cy);
    ctx.lineTo(cx + 70, cy);
    ctx.stroke();
    ctx.strokeStyle = '#33e05a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 60, cy - 6);
    ctx.lineTo(cx + 60, cy - 6);
    ctx.moveTo(cx + 4, cy - 70);
    ctx.lineTo(cx + 4, cy + 60);
    ctx.stroke();
    // speed and altitude tapes
    for (const [x0, label, val] of [
      [w * 0.04, 'SPD', '250'],
      [w * 0.82, 'ALT', '12000'],
    ]) {
      ctx.fillStyle = '#39434c';
      ctx.fillRect(x0, h * 0.12, w * 0.14, h * 0.76);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.font = '16px Arial';
      ctx.fillStyle = '#ffffff';
      for (let k = -3; k <= 3; k++) {
        const y = cy + k * 34;
        ctx.beginPath();
        ctx.moveTo(x0 + (label === 'SPD' ? w * 0.12 : 0), y);
        ctx.lineTo(x0 + (label === 'SPD' ? w * 0.14 : w * 0.02), y);
        ctx.stroke();
      }
      ctx.fillStyle = '#000';
      ctx.fillRect(x0 + 4, cy - 16, w * 0.14 - 8, 32);
      ctx.strokeStyle = '#ffd400';
      ctx.strokeRect(x0 + 4, cy - 16, w * 0.14 - 8, 32);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(val, x0 + w * 0.07, cy + 8);
    }
    // FMA strip and heading
    ctx.fillStyle = '#0b1117';
    ctx.fillRect(0, 0, w, h * 0.1);
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#33e05a';
    ['SPD', 'HDG', 'ALT', 'AP1'].forEach((t, i) => ctx.fillText(t, w * (0.14 + i * 0.24), h * 0.075));
    ctx.fillStyle = '#d7dde2';
    ctx.font = '18px Arial';
    ctx.fillText('270', cx, h * 0.97);
  });
}

function ndTexture() {
  return canvasTex(512, 320, (ctx, w, h) => {
    drawBezel(ctx, w, h);
    const cx = w * 0.5;
    const cy = h * 0.93;
    ctx.strokeStyle = '#e6ecef';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, h * 0.78, Math.PI * 1.18, Math.PI * 1.82);
    ctx.stroke();
    ctx.setLineDash([6, 8]);
    ctx.beginPath();
    ctx.arc(cx, cy, h * 0.4, Math.PI * 1.18, Math.PI * 1.82);
    ctx.stroke();
    ctx.setLineDash([]);
    for (let a = 1.2; a <= 1.81; a += 0.05) {
      const r0 = h * 0.78;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a * Math.PI) * r0, cy + Math.sin(a * Math.PI) * r0);
      ctx.lineTo(cx + Math.cos(a * Math.PI) * (r0 - 10), cy + Math.sin(a * Math.PI) * (r0 - 10));
      ctx.stroke();
    }
    // magenta route with waypoints
    ctx.strokeStyle = '#ff3cf2';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 10);
    ctx.lineTo(cx + 40, cy - 120);
    ctx.lineTo(cx + 10, cy - 220);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '14px Arial';
    for (const [x, y, t] of [
      [cx + 40, cy - 120, 'PD201'],
      [cx + 10, cy - 220, 'SASAN'],
    ]) {
      ctx.strokeStyle = '#ffffff';
      ctx.strokeRect(x - 5, y - 5, 10, 10);
      ctx.fillText(t, x + 10, y + 4);
    }
    // weather returns
    ctx.fillStyle = 'rgba(54,214,90,0.55)';
    ctx.beginPath();
    ctx.ellipse(cx - 120, cy - 150, 38, 18, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,214,0,0.55)';
    ctx.beginPath();
    ctx.ellipse(cx - 118, cy - 152, 16, 8, -0.4, 0, Math.PI * 2);
    ctx.fill();
    // own-ship
    ctx.strokeStyle = '#ffd400';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 22);
    ctx.lineTo(cx, cy + 4);
    ctx.moveTo(cx - 14, cy - 12);
    ctx.lineTo(cx + 14, cy - 12);
    ctx.stroke();
    ctx.fillStyle = '#33e05a';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('GS 412  TAS 428', 12, 22);
    ctx.textAlign = 'right';
    ctx.fillText('ARC 40', w - 12, 22);
  });
}

function eicasTexture() {
  return canvasTex(512, 320, (ctx, w, h) => {
    drawBezel(ctx, w, h);
    ctx.lineWidth = 3;
    const dial = (x, y, r, v, label) => {
      ctx.strokeStyle = '#d6dde2';
      ctx.beginPath();
      ctx.arc(x, y, r, Math.PI * 0.8, Math.PI * 2.05);
      ctx.stroke();
      ctx.strokeStyle = '#ff3b30';
      ctx.beginPath();
      ctx.arc(x, y, r, Math.PI * 1.95, Math.PI * 2.05);
      ctx.stroke();
      const a = Math.PI * (0.8 + 1.25 * v);
      ctx.strokeStyle = '#33e05a';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      ctx.stroke();
      ctx.fillStyle = '#33e05a';
      ctx.font = 'bold 18px Arial';
      ctx.textAlign = 'center';
      ctx.fillText((v * 100).toFixed(1), x + r * 0.15, y + r * 0.62);
      ctx.fillStyle = '#9fb0bb';
      ctx.font = '14px Arial';
      ctx.fillText(label, x, y - r - 8);
    };
    dial(w * 0.17, h * 0.3, 44, 0.82, 'N1');
    dial(w * 0.43, h * 0.3, 44, 0.82, 'N1');
    dial(w * 0.17, h * 0.72, 34, 0.55, 'EGT');
    dial(w * 0.43, h * 0.72, 34, 0.56, 'EGT');
    ctx.textAlign = 'left';
    ctx.font = 'bold 16px Arial';
    ctx.fillStyle = '#33e05a';
    ctx.fillText('FOB 14 200 KG', w * 0.62, h * 0.18);
    ctx.fillStyle = '#d6dde2';
    ctx.font = '15px Arial';
    ['FLAP 0', 'GEAR UP', 'CAB ALT 6400 FT', 'CKPT DOOR LOCKED'].forEach((t, i) =>
      ctx.fillText(t, w * 0.62, h * (0.36 + i * 0.12))
    );
    ctx.strokeStyle = '#3b4650';
    ctx.lineWidth = 1;
    ctx.strokeRect(w * 0.6, h * 0.08, w * 0.37, h * 0.84);
  });
}

function systemsTexture() {
  return canvasTex(512, 320, (ctx, w, h) => {
    drawBezel(ctx, w, h);
    ctx.fillStyle = '#9fb0bb';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('HYDRAULIC', w / 2, 30);
    ctx.lineWidth = 4;
    const sys = [
      ['SYS 1', '#33e05a'],
      ['SYS 2', '#33e05a'],
      ['SYS 3', '#33e05a'],
    ];
    sys.forEach(([t, c], i) => {
      const x = w * (0.22 + i * 0.28);
      ctx.strokeStyle = c;
      ctx.beginPath();
      ctx.moveTo(x, 70);
      ctx.lineTo(x, 250);
      ctx.stroke();
      ctx.fillStyle = c;
      ctx.font = 'bold 18px Arial';
      ctx.fillText(t, x, 60);
      ctx.fillText('3000', x, 280);
      ctx.strokeRect(x - 26, 130, 52, 40);
    });
    ctx.fillStyle = '#d6dde2';
    ctx.font = '14px Arial';
    ctx.fillText('ELEC · HYD · FUEL · ECS · DOORS · CHECKLIST', w / 2, h - 10);
  });
}

function efbTexture() {
  return canvasTex(256, 180, (ctx, w, h) => {
    ctx.fillStyle = '#f3f1ea';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#2d5d9a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(30, h - 30);
    ctx.lineTo(w - 40, 40);
    ctx.stroke();
    ctx.strokeStyle = '#b44';
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(w * 0.6, h * 0.45, 12 + i * 12, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#1b2733';
    ctx.font = 'bold 13px Arial';
    ctx.fillText('ZSPD  RWY 35L', 10, 18);
  });
}

// Display formats after the photographs: outer screens carry the PFD over a
// compass rose, inner screens the weather-radar map beside a systems page,
// and the lower centre screen a route page beside the electronic checklist.
function outerDisplayTexture() {
  return canvasTex(640, 400, (ctx, w, h) => {
    drawBezel(ctx, w, h);
    const pw = w * 0.62;
    const ph = h * 0.6;
    const ox = w * 0.06;
    const oy = h * 0.05;
    ctx.save();
    ctx.beginPath();
    ctx.rect(ox + pw * 0.2, oy + 8, pw * 0.6, ph - 8);
    ctx.clip();
    ctx.fillStyle = '#2d7fd0';
    ctx.fillRect(ox, oy, pw, ph * 0.55);
    ctx.fillStyle = '#8a4b22';
    ctx.fillRect(ox, oy + ph * 0.55, pw, ph);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ox, oy + ph * 0.55);
    ctx.lineTo(ox + pw, oy + ph * 0.55);
    for (const d of [-30, -15, 15, 30]) {
      ctx.moveTo(ox + pw * 0.44, oy + ph * 0.55 + d);
      ctx.lineTo(ox + pw * 0.56, oy + ph * 0.55 + d);
    }
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = '#ffd400';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(ox + pw * 0.33, oy + ph * 0.55);
    ctx.lineTo(ox + pw * 0.45, oy + ph * 0.55);
    ctx.moveTo(ox + pw * 0.55, oy + ph * 0.55);
    ctx.lineTo(ox + pw * 0.67, oy + ph * 0.55);
    ctx.stroke();
    for (const [x, v] of [
      [ox, '250'],
      [ox + pw * 0.82, '12000'],
    ]) {
      ctx.fillStyle = '#3c4650';
      ctx.fillRect(x, oy + 8, pw * 0.17, ph - 8);
      ctx.fillStyle = '#000';
      ctx.fillRect(x + 3, oy + ph * 0.5, pw * 0.17 - 6, 30);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 20px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(v, x + pw * 0.085, oy + ph * 0.5 + 22);
    }
    // compass rose below
    const cx = ox + pw / 2;
    const cy = h * 1.02;
    ctx.strokeStyle = '#e8ecef';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, h * 0.34, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    for (let a = 1.12; a < 1.9; a += 0.06) {
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a * Math.PI) * h * 0.34, cy + Math.sin(a * Math.PI) * h * 0.34);
      ctx.lineTo(cx + Math.cos(a * Math.PI) * h * 0.3, cy + Math.sin(a * Math.PI) * h * 0.3);
      ctx.stroke();
    }
    ctx.strokeStyle = '#ff3cf2';
    ctx.beginPath();
    ctx.moveTo(cx, cy - h * 0.33);
    ctx.lineTo(cx, cy - h * 0.12);
    ctx.stroke();
    // right column: engine bars and messages
    ctx.fillStyle = '#0e151b';
    ctx.fillRect(w * 0.71, h * 0.05, w * 0.27, h * 0.9);
    ctx.fillStyle = '#e6edf0';
    ctx.font = 'bold 15px Arial';
    ctx.textAlign = 'left';
    ['N1  82.0', 'N1  82.1', 'EGT 615', 'EGT 618', 'FF  1240', 'FF  1236'].forEach((t, i) =>
      ctx.fillText(t, w * 0.73, h * (0.14 + i * 0.075))
    );
    ctx.fillStyle = '#33e05a';
    ctx.fillText('CABIN ALT', w * 0.73, h * 0.66);
    ctx.fillStyle = '#ffb020';
    ctx.fillText('SEAT BELTS', w * 0.73, h * 0.76);
  });
}

function innerDisplayTexture() {
  return canvasTex(640, 400, (ctx, w, h) => {
    drawBezel(ctx, w, h);
    const mw = w * 0.62;
    const cx = mw * 0.5;
    const cy = h * 0.96;
    // weather returns first, under the range rings
    const blob = (x, y, r, col) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * 0.6, 0.4, 0, Math.PI * 2);
      ctx.fill();
    };
    blob(cx - 110, cy - 200, 70, 'rgba(46,200,70,0.85)');
    blob(cx + 90, cy - 250, 60, 'rgba(46,200,70,0.85)');
    blob(cx - 100, cy - 205, 34, 'rgba(255,220,0,0.9)');
    blob(cx + 95, cy - 250, 26, 'rgba(255,220,0,0.9)');
    blob(cx - 96, cy - 206, 12, 'rgba(240,40,40,0.95)');
    ctx.strokeStyle = '#e8ecef';
    ctx.lineWidth = 2;
    for (const r of [0.45, 0.88]) {
      ctx.beginPath();
      ctx.arc(cx, cy, h * r, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
    ctx.strokeStyle = '#ff3cf2';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 12);
    ctx.lineTo(cx + 30, cy - 160);
    ctx.lineTo(cx + 10, cy - 320);
    ctx.stroke();
    ctx.strokeStyle = '#ffd400';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 26);
    ctx.lineTo(cx, cy);
    ctx.moveTo(cx - 14, cy - 15);
    ctx.lineTo(cx + 14, cy - 15);
    ctx.stroke();
    // systems page on the right
    const sx = mw + 8;
    ctx.fillStyle = '#0d141a';
    ctx.fillRect(sx, 8, w - sx - 8, h - 16);
    ctx.strokeStyle = '#33e05a';
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      const x = sx + 30 + i * 70;
      ctx.beginPath();
      ctx.moveTo(x, 70);
      ctx.lineTo(x, 250);
      ctx.stroke();
      ctx.strokeRect(x - 18, 140, 36, 36);
    }
    ctx.fillStyle = '#cfd8dd';
    ctx.font = 'bold 15px Arial';
    ctx.fillText('FUEL', sx + 12, 36);
    ctx.fillStyle = '#33e05a';
    ctx.fillText('14 200 KG', sx + 12, h - 40);
  });
}

function checklistTexture() {
  return canvasTex(640, 420, (ctx, w, h) => {
    ctx.fillStyle = '#0a0f14';
    ctx.fillRect(0, 0, w, h);
    const half = w / 2;
    const header = (x, title, tabs) => {
      ctx.fillStyle = '#dfe6ea';
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(title, x + half / 2, 22);
      tabs.forEach((t, i) => {
        ctx.strokeStyle = i === 0 ? '#33e05a' : '#7f8c95';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 10 + i * 74, 34, 66, 24);
        ctx.fillStyle = i === 0 ? '#33e05a' : '#cfd8dd';
        ctx.font = '12px Arial';
        ctx.fillText(t, x + 43 + i * 74, 51);
      });
    };
    header(0, 'Guidance - Route 1', ['Lateral', 'Vertical', 'Perf', 'Plan']);
    header(half, 'Checklist', ['Normal', 'Abnormal', 'Emerg', 'Reset']);
    ctx.textAlign = 'left';
    ctx.font = '13px monospace';
    for (let i = 0; i < 11; i++) {
      const y = 86 + i * 28;
      ctx.fillStyle = i === 3 ? '#3fd0ff' : '#dfe6ea';
      ctx.fillText(`WPT0${i + 1}  15.1  210  8000  1450.5`, 12, y);
      ctx.strokeStyle = '#2a333a';
      ctx.beginPath();
      ctx.moveTo(8, y + 8);
      ctx.lineTo(half - 8, y + 8);
      ctx.stroke();
      const items = ['Oxygen', 'Passenger Signs', 'Flight Instruments', 'QNH', 'Autobrake', 'Parking Brake', 'Fuel Control', 'Flight Mgmt Computer', 'Take Off Thrust', 'Ref Speeds', 'Seat Belts'];
      ctx.fillStyle = i < 3 ? '#33e05a' : '#dfe6ea';
      ctx.fillText(items[i], half + 12, y);
      ctx.fillText(i < 3 ? 'Checked' : 'Set', half + 220, y);
    }
    ctx.strokeStyle = '#4b5660';
    ctx.beginPath();
    ctx.moveTo(half, 30);
    ctx.lineTo(half, h - 10);
    ctx.stroke();
  });
}

function mkbTexture() {
  // multifunction keyboard: function keys, numeric and A–Z pads, trackball
  return canvasTex(200, 360, (ctx, w, h) => {
    ctx.fillStyle = '#26282b';
    ctx.fillRect(0, 0, w, h);
    const key = (x, y, kw, kh) => {
      ctx.fillStyle = '#121416';
      ctx.fillRect(x, y, kw, kh);
      ctx.fillStyle = '#d9dee1';
      ctx.fillRect(x + kw * 0.3, y + kh * 0.45, kw * 0.4, 2);
    };
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) key(16 + c * 44, 12 + r * 26, 36, 20);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) key(30 + c * 46, 72 + r * 26, 36, 20);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) key(10 + c * 30, 182 + r * 22, 24, 17);
    ctx.fillStyle = '#0c0d0e';
    ctx.beginPath();
    ctx.ellipse(w / 2, h - 30, 46, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8c959b';
    ctx.lineWidth = 2;
    ctx.stroke();
  });
}

function radioPanelTexture(title) {
  return canvasTex(256, 160, (ctx, w, h) => {
    ctx.fillStyle = '#26292c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#081016';
    ctx.fillRect(38, 22, 180, 96);
    ctx.strokeStyle = '#6f7a82';
    ctx.strokeRect(38, 22, 180, 96);
    ctx.fillStyle = '#3fd0ff';
    ctx.font = 'bold 18px monospace';
    ctx.fillText(title, 48, 46);
    ctx.fillStyle = '#33e05a';
    ctx.fillText('124.875', 48, 72);
    ctx.fillStyle = '#dfe6ea';
    ctx.fillText('118.050', 136, 72);
    ctx.fillStyle = '#ffb020';
    ctx.font = '14px monospace';
    ctx.fillText('ATC 1200  TCAS STBY', 48, 104);
    ctx.fillStyle = '#c9cfd3';
    for (let i = 0; i < 5; i++) {
      ctx.fillRect(10, 20 + i * 22, 16, 10);
      ctx.fillRect(w - 26, 20 + i * 22, 16, 10);
    }
  });
}

function aftPedestalTexture() {
  return canvasTex(256, 360, (ctx, w, h) => {
    ctx.fillStyle = '#25282b';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#4c545a';
    ctx.lineWidth = 2;
    for (const [x, y, ww, hh] of [
      [6, 6, 118, 160],
      [132, 6, 118, 160],
      [6, 174, 118, 180],
      [132, 174, 118, 180],
    ]) {
      ctx.strokeRect(x, y, ww, hh);
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const cx = x + 22 + c * 37;
          const cy = y + 30 + r * 46;
          ctx.fillStyle = '#c9ced2';
          ctx.beginPath();
          ctx.arc(cx, cy, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#121416';
          ctx.fillRect(cx - 3, cy - 14, 6, 10);
        }
      }
    }
    ctx.fillStyle = '#e8ecee';
    ctx.font = 'bold 13px Arial';
    ctx.fillText('PARKING', 14, 300);
    ctx.fillText('BRAKE', 14, 316);
    ctx.fillText('COCKPIT DOOR', 14, 344);
    ctx.fillText('RAM AIR TURBINE', 136, 190);
    ctx.fillText('TRANSPONDER', 136, 300);
  });
}

// Panel faces drawn as switch grids / control heads.
function overheadTexture() {
  // dark-grey overhead with white-legend switches, a few lit annunciators
  // along the forward edge (as on the ground in the reference photos)
  return canvasTex(512, 900, (ctx, w, h) => {
    ctx.fillStyle = '#2a2e32';
    ctx.fillRect(0, 0, w, h);
    const rnd = (() => {
      let t = 7;
      return () => ((t = (t * 9301 + 49297) % 233280) / 233280);
    })();
    const rows = 13;
    const rh = h / rows;
    for (let r = 0; r < rows; r++) {
      const y0 = r * rh;
      ctx.strokeStyle = '#4b5258';
      ctx.lineWidth = 2;
      ctx.strokeRect(6, y0 + 5, w - 12, rh - 10);
      // three sub-panels across
      for (const px of [w / 3, (2 * w) / 3]) {
        ctx.beginPath();
        ctx.moveTo(px, y0 + 5);
        ctx.lineTo(px, y0 + rh - 5);
        ctx.stroke();
      }
      const cols = 9;
      const cw = (w - 12) / cols;
      for (let c = 0; c < cols; c++) {
        const x = 6 + c * cw + cw / 2;
        const y = y0 + rh / 2 + 4;
        const k = rnd();
        if (r < 2 && k < 0.45) {
          // annunciator push-buttons near the windshield
          const col = k < 0.12 ? '#ff4136' : k < 0.3 ? '#ffb020' : '#f4f1e8';
          ctx.fillStyle = '#121518';
          ctx.fillRect(x - cw * 0.36, y - rh * 0.26, cw * 0.72, rh * 0.42);
          ctx.fillStyle = col;
          ctx.fillRect(x - cw * 0.3, y - rh * 0.2, cw * 0.6, rh * 0.14);
        } else if (k < 0.32) {
          ctx.fillStyle = '#111417';
          ctx.fillRect(x - cw * 0.34, y - rh * 0.24, cw * 0.68, rh * 0.4);
          ctx.strokeStyle = '#8d969c';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(x - cw * 0.34, y - rh * 0.24, cw * 0.68, rh * 0.4);
        } else if (k < 0.75) {
          ctx.fillStyle = '#c8cdd0';
          ctx.beginPath();
          ctx.arc(x, y - 2, cw * 0.17, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#e8ecee';
          ctx.fillRect(x - 1.5, y - 2 - cw * 0.3, 3, cw * 0.3);
        } else {
          ctx.fillStyle = '#16191c';
          ctx.beginPath();
          ctx.arc(x, y - 2, cw * 0.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#e8ecee';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x, y - 2);
          ctx.lineTo(x + cw * 0.15, y - 2 - cw * 0.12);
          ctx.stroke();
        }
        ctx.fillStyle = 'rgba(232,236,238,0.55)';
        ctx.fillRect(x - cw * 0.25, y + rh * 0.24, cw * 0.5, 2);
      }
    }
  });
}

function keypadTexture({ w = 256, h = 256, head = '', rows = 5, cols = 6, bg = '#b9bec1' } = {}) {
  return canvasTex(w, h, (ctx) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    let y = 10;
    if (head) {
      ctx.fillStyle = '#0b0f12';
      ctx.fillRect(12, y, w - 24, 40);
      ctx.fillStyle = '#ffb347';
      ctx.font = 'bold 22px monospace';
      ctx.fillText(head, 20, y + 28);
      y += 52;
    }
    const cw = (w - 20) / cols;
    const rh = (h - y - 10) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.fillStyle = '#1b1f23';
        ctx.fillRect(10 + c * cw + 3, y + r * rh + 3, cw - 6, rh - 6);
        ctx.fillStyle = 'rgba(235,238,240,0.7)';
        ctx.fillRect(10 + c * cw + cw * 0.3, y + r * rh + rh * 0.45, cw * 0.4, 2);
      }
    }
  });
}

function fcpTexture() {
  return canvasTex(1024, 128, (ctx, w, h) => {
    ctx.fillStyle = '#2c3135';
    ctx.fillRect(0, 0, w, h);
    const windows = [
      ['SPD', '250', 0.12],
      ['HDG', '270', 0.32],
      ['ALT', '12000', 0.58],
      ['V/S', '+1500', 0.82],
    ];
    for (const [label, val, fx] of windows) {
      const x = fx * w;
      ctx.fillStyle = '#0a0f12';
      ctx.fillRect(x - 70, 16, 140, 44);
      ctx.fillStyle = '#ffb347';
      ctx.font = 'bold 34px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(val, x, 50);
      ctx.fillStyle = '#d9e0e4';
      ctx.font = 'bold 18px Arial';
      ctx.fillText(label, x, 84);
      ctx.fillStyle = '#c8cfd4';
      ctx.beginPath();
      ctx.arc(x, 108, 13, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const fx of [0.22, 0.45, 0.7, 0.93]) {
      for (const dy of [22, 66]) {
        ctx.fillStyle = '#15191c';
        ctx.fillRect(fx * w - 26, dy, 52, 32);
        ctx.fillStyle = '#d9e0e4';
        ctx.fillRect(fx * w - 14, dy + 20, 28, 3);
        ctx.fillStyle = '#33e05a';
        ctx.fillRect(fx * w - 12, dy + 5, 24, 4);
      }
    }
  });
}

// ---------------------------------------------------------------------------
// Flight deck
//
// Arrangement and colours follow photographs of the delivered C919 flight
// deck: pale grey lining and side consoles, cream leather pilot seats with
// sheepskin-grey cushions, a dark main panel carrying four 15.4 in displays
// edge to edge with a small standby display in the middle, the fifth display
// low in the centre above the thrust levers, a dark glareshield, a dark
// overhead with lit annunciators towards the windshield, and a light-grey
// pedestal studded with black keypads.
// ---------------------------------------------------------------------------

function rbox(parent, mat, [w, h, d], [x, y, z], rotZ = 0, r = 0.03) {
  const m = mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), mat);
  m.position.set(x, y, z);
  m.rotation.z = rotZ;
  parent.add(m);
  return m;
}

// A texture lying flat on a horizontal surface, readable from the seats:
// width runs across the cockpit (Z), height runs forward (+X).
function flatPlane(parent, tex, wz, dx, pos) {
  const geo = new THREE.PlaneGeometry(wz, dx);
  geo.rotateX(-Math.PI / 2);
  geo.rotateY(-Math.PI / 2);
  const m = mesh(geo, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  m.position.copy(pos);
  parent.add(m);
  return m;
}

function texPlane(parent, tex, w, h, pos, look) {
  const m = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  m.position.copy(pos);
  m.lookAt(look);
  parent.add(m);
  return m;
}

function buildPilotSeat(g, I, x, z) {
  const F = DECK_FLOOR_Y;
  const s = Math.sign(z) || 1;
  // tracks and pedestal base
  for (const dz of [-0.17, 0.17]) box(g, I.metal, [0.62, 0.03, 0.04], [x + 0.02, F + 0.015, z + dz]);
  rbox(g, I.black, [0.4, 0.3, 0.34], [x, F + 0.18, z], 0, 0.04);
  // cushion (sheepskin-grey) on a cream pan
  rbox(g, I.seatCream, [0.54, 0.12, 0.54], [x, F + 0.38, z], 0, 0.05);
  rbox(g, I.pilotSheep, [0.48, 0.07, 0.46], [x + 0.01, F + 0.46, z], 0, 0.035);
  // backrest with side bolsters and a winged headrest
  const tilt = 0.2;
  const bx = (h) => x - 0.27 - Math.sin(tilt) * h;
  const by = (h) => F + 0.44 + Math.cos(tilt) * h;
  rbox(g, I.seatCream, [0.15, 0.82, 0.52], [bx(0.41), by(0.41), z], tilt, 0.06);
  rbox(g, I.pilotSheep, [0.05, 0.6, 0.38], [bx(0.38) + 0.085, by(0.38), z], tilt, 0.025);
  for (const dz of [-0.24, 0.24]) {
    rbox(g, I.seatCream, [0.2, 0.62, 0.08], [bx(0.36) + 0.05, by(0.36), z + dz], tilt, 0.035);
  }
  rbox(g, I.seatCream, [0.17, 0.26, 0.4], [bx(0.95) + 0.02, by(0.95), z], tilt, 0.06);
  // armrests on both sides (inboard folds up in service)
  for (const dz of [-0.31, 0.31]) {
    box(g, I.black, [0.04, 0.26, 0.04], [x - 0.16, F + 0.58, z + dz]);
    rbox(g, I.seatCream, [0.42, 0.07, 0.09], [x - 0.02, F + 0.72, z + dz], 0, 0.03);
  }
  void s;
}

export function buildFlightDeck(I, sideZ) {
  const g = new THREE.Group();
  g.name = 'flight-deck';
  const F = DECK_FLOOR_Y;
  const anchors = {};

  // floor
  {
    const pos = [];
    const idx = [];
    let i = 0;
    for (let x = DECK_BULKHEAD_X; x <= 17.76; x += 0.12) {
      const hw = sideZ(x, F + 0.02) - 0.03;
      pos.push(x, F, hw, x, F, -hw);
      if (i > 0) {
        const a = (i - 1) * 2;
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
      i += 1;
    }
    const fg = new THREE.BufferGeometry();
    fg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    fg.setIndex(idx);
    fg.computeVertexNormals();
    if (fg.attributes.normal.getY(0) < 0) {
      fg.setIndex(idx.map((v, k) => idx[k - (k % 3) + [0, 2, 1][k % 3]]));
      fg.computeVertexNormals();
    }
    g.add(mesh(fg, I.deckFloor));
    box(g, I.deckFloor, [0.04, F - CABIN_FLOOR_Y, 1.2], [DECK_BULKHEAD_X, (F + CABIN_FLOOR_Y) / 2, 0]);
  }

  // ---- pilot seats and rudder pedals ------------------------------------
  const seatX = 16.22;
  for (const s of [1, -1]) {
    const z = s * 0.53;
    buildPilotSeat(g, I, seatX, z);
    for (const a of [-0.12, 0.12]) rbox(g, I.black, [0.05, 0.24, 0.1], [17.1, F + 0.2, z + a], -0.35, 0.02);
  }

  // ---- side consoles: side-stick, tiller, EFB ---------------------------
  const stickGrip = new THREE.CapsuleGeometry(0.032, 0.12, 4, 12);
  for (const s of [1, -1]) {
    const zi = 0.9;
    const x0 = 15.7;
    const x1 = 17.08;
    const top = F + 0.66;
    const zo = Math.min(sideZ((x0 + x1) / 2, top) - 0.04, 1.64);
    rbox(g, I.consoleLight, [x1 - x0, top - F, zo - zi], [(x0 + x1) / 2, (top + F) / 2, s * ((zi + zo) / 2)], 0, 0.03);
    // dark inset panels along the console top
    for (const [cx, len] of [
      [16.0, 0.42],
      [16.48, 0.34],
    ]) {
      flatPlane(
        g,
        keypadTexture({ w: 256, h: 128, rows: 2, cols: 5, bg: '#2b3035' }),
        zo - zi - 0.1,
        len,
        new THREE.Vector3(cx, top + 0.003, s * ((zi + zo) / 2))
      );
    }
    // side-stick on the forward end
    const sx = 16.82;
    const sz = s * 1.07;
    rbox(g, I.black, [0.16, 0.03, 0.14], [sx, top + 0.015, sz], 0, 0.012);
    const boot = mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.06, 16), I.black);
    boot.position.set(sx, top + 0.05, sz);
    g.add(boot);
    const grip = mesh(stickGrip, I.grip);
    grip.position.set(sx + 0.035, top + 0.16, sz);
    grip.rotation.set(s * 0.12, 0, -0.32);
    g.add(grip);
    box(g, I.warning, [0.025, 0.012, 0.02], [sx + 0.08, top + 0.245, sz]);
    if (s < 0) anchors.sidestick = new THREE.Vector3(sx, top + 0.24, sz);
    // steering tiller
    const tiller = mesh(new THREE.TorusGeometry(0.055, 0.013, 8, 22), I.black);
    tiller.rotation.x = Math.PI / 2;
    tiller.position.set(16.5, top + 0.035, s * 1.14);
    g.add(tiller);
    // EFB tablet on the window frame ahead of the side-stick
    const efbZ = Math.min(sideZ(16.95, F + 1.0) - 0.1, 1.5);
    const efbPos = new THREE.Vector3(16.95, F + 0.98, s * efbZ);
    const pilot = new THREE.Vector3(16.25, F + 1.25, s * 0.55);
    const efbFrame = mesh(new RoundedBoxGeometry(0.3, 0.22, 0.025, 2, 0.012), I.black);
    efbFrame.position.copy(efbPos);
    efbFrame.lookAt(pilot);
    g.add(efbFrame);
    texPlane(g, efbTexture(), 0.27, 0.19, efbPos.clone().addScaledVector(pilot.clone().sub(efbPos).normalize(), 0.014), pilot);
    box(g, I.black, [0.03, 0.03, 0.12], [16.95, F + 0.84, s * (efbZ - 0.05)]);
    // stowed meal table under the side window
    rbox(g, I.consoleLight, [0.38, 0.025, 0.26], [16.6, F + 0.69, s * (zi + 0.14)], 0, 0.01);
  }

  // ---- main instrument panel: dark band, four displays + standby ---------
  const tilt = 0.2;
  const panelX = 17.32;
  const panelY0 = F + 0.4;
  const panelY1 = F + 1.12;
  const panelMidY = (panelY0 + panelY1) / 2;
  const panelH = panelY1 - panelY0;
  const panelW = 2.42;
  const panel = rbox(g, I.panel, [0.08, panelH, panelW], [panelX, panelMidY, 0], -tilt, 0.025);
  panel.name = 'main-instrument-panel';
  const up = new THREE.Vector3(Math.sin(tilt), Math.cos(tilt), 0);
  const normal = new THREE.Vector3(-Math.cos(tilt), Math.sin(tilt), 0);
  const faceCenter = new THREE.Vector3(panelX, panelMidY, 0).addScaledVector(normal, 0.042);
  const onPanel = (v, z, out = 0.002) =>
    faceCenter.clone().addScaledVector(up, v).addScaledVector(normal, out).add(new THREE.Vector3(0, 0, z));
  const dispW = 0.4;
  const dispH = 0.265;
  const tex = {
    pfd: pfdTexture(),
    outer: outerDisplayTexture(),
    inner: innerDisplayTexture(),
    sys: checklistTexture(),
  };
  const screens = [];
  const addScreen = (kind, pos, nrm, w = dispW, h = dispH) => {
    const frame = mesh(new THREE.PlaneGeometry(w + 0.03, h + 0.03), I.black);
    frame.position.copy(pos);
    frame.lookAt(pos.clone().add(nrm));
    g.add(frame);
    const scr = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex[kind], toneMapped: false }));
    scr.position.copy(pos).addScaledVector(nrm, 0.003);
    scr.lookAt(scr.position.clone().add(nrm));
    scr.name = `display-${kind}`;
    g.add(scr);
    screens.push(scr);
    return scr;
  };
  const rowV = 0.14;
  for (const [kind, z] of [
    ['outer', -0.92],
    ['inner', -0.5],
    ['inner', 0.5],
    ['outer', 0.92],
  ]) {
    addScreen(kind, onPanel(rowV, z), normal);
  }
  anchors.panel = onPanel(rowV + dispH / 2 + 0.04, -0.92);
  // standby display at the top of the centre column, gear lever below it
  addScreen('pfd', onPanel(rowV + 0.04, 0, 0.004), normal, 0.13, 0.1).name = 'display-standby';
  const gearBase = onPanel(-0.08, 0.13, 0.01);
  box(g, I.black, [0.02, 0.16, 0.06], gearBase.toArray(), -tilt);
  const gearKnob = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.035, 18), I.metal);
  gearKnob.position.copy(onPanel(-0.05, 0.13, 0.08));
  gearKnob.rotation.z = Math.PI / 2 - tilt;
  g.add(gearKnob);
  // small clock / chrono heads beside the outer displays
  for (const z of [-1.17, 1.17]) {
    const c = mesh(new THREE.CircleGeometry(0.035, 24), I.black);
    c.position.copy(onPanel(rowV, z, 0.004));
    c.lookAt(c.position.clone().add(normal));
    g.add(c);
  }

  // fold-out tables stowed in the knee panel under each pilot's displays
  for (const s of [1, -1]) {
    const tpos = onPanel(-0.22, s * 0.7, 0.03);
    rbox(g, I.consoleLight, [0.05, 0.07, 0.6], tpos.toArray(), -tilt, 0.02);
  }
  // standby compass hanging from the windshield centre post
  {
    const cx = 17.72;
    const cy = 4.98;
    rbox(g, I.consoleLight, [0.06, 0.2, 0.07], [cx, cy + 0.06, 0], 0, 0.02);
    rbox(g, I.black, [0.08, 0.11, 0.1], [cx - 0.01, cy - 0.04, 0], 0, 0.02);
    const dial = mesh(new THREE.CircleGeometry(0.035, 24), new THREE.MeshBasicMaterial({ color: 0xe9ecef, toneMapped: false }));
    dial.position.set(cx - 0.052, cy - 0.04, 0);
    dial.rotation.y = -Math.PI / 2;
    g.add(dial);
  }

  // ---- lower centre display on the pedestal nose, keypads either side ----
  const lowerTilt = 0.5;
  const lowerNormal = new THREE.Vector3(-Math.cos(lowerTilt), Math.sin(lowerTilt), 0);
  const lowerPos = new THREE.Vector3(17.18, F + 0.6, 0);
  // keyboard housing: display flanked by two multifunction keyboards with
  // trackballs, a little wider than the pedestal
  rbox(g, I.pedestal, [0.42, 0.07, 0.94], [17.2, F + 0.57, 0], -(Math.PI / 2 - lowerTilt), 0.025);
  addScreen('sys', lowerPos.clone().addScaledVector(lowerNormal, 0.04), lowerNormal).name = 'display-lower-centre';
  const mkb = mkbTexture();
  for (const s of [1, -1]) {
    const c = lowerPos.clone().addScaledVector(lowerNormal, 0.041).add(new THREE.Vector3(0, 0, s * 0.33));
    texPlane(g, mkb, 0.17, 0.3, c, c.clone().add(lowerNormal));
  }

  // ---- glareshield: FCP centre, EFIS panels, master warning/caution ------
  const gsY = panelY1 + 0.025;
  rbox(g, I.coaming, [0.46, 0.08, 2.1], [panelX + 0.08, gsY + 0.025, 0], 0, 0.035);
  const fcpFace = new THREE.Vector3(panelX - 0.165, gsY, 0);
  rbox(g, I.black, [0.05, 0.12, 0.8], [panelX - 0.13, gsY, 0], 0, 0.015);
  texPlane(g, fcpTexture(), 0.76, 0.1, fcpFace, fcpFace.clone().add(new THREE.Vector3(-1, 0, 0)));
  const efisTex = keypadTexture({ w: 320, h: 96, rows: 2, cols: 7, bg: '#2c3135' });
  for (const s of [1, -1]) {
    const pz = s * 0.63;
    rbox(g, I.black, [0.05, 0.11, 0.38], [panelX - 0.13, gsY, pz], 0, 0.015);
    const f = new THREE.Vector3(panelX - 0.165, gsY, pz);
    texPlane(g, efisTex, 0.34, 0.09, f, f.clone().add(new THREE.Vector3(-1, 0, 0)));
    box(g, I.warning, [0.02, 0.038, 0.07], [panelX - 0.16, gsY + 0.02, s * 0.93]);
    box(g, I.caution, [0.02, 0.038, 0.07], [panelX - 0.16, gsY - 0.025, s * 0.93]);
  }
  anchors.glareshield = new THREE.Vector3(panelX - 0.15, gsY + 0.09, 0);
  // matt-black coaming running forward from the glareshield to the base of
  // the windshields, so the panes sit straight on it as in the photographs
  {
    const yTop = gsY + 0.06;
    const xs = [];
    for (let x = panelX - 0.05; x <= 18.36; x += 0.06) xs.push(x);
    const shape = new THREE.Shape();
    const hw = (x) => Math.max(0.05, sideZ(x, yTop) - 0.015);
    shape.moveTo(xs[0], -hw(xs[0]));
    for (const x of xs) shape.lineTo(x, -hw(x));
    for (let i = xs.length - 1; i >= 0; i--) shape.lineTo(xs[i], hw(xs[i]));
    shape.closePath();
    const cg = new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: false });
    cg.rotateX(Math.PI / 2);
    cg.translate(0, yTop, 0);
    const coaming = mesh(cg, I.coaming);
    coaming.name = 'glareshield-coaming';
    g.add(coaming);
  }

  // ---- head-up display: combiners stowed up against the ceiling ----------
  for (const s of [1, -1]) {
    const z = s * 0.53;
    const glass = mesh(new THREE.PlaneGeometry(0.2, 0.15), I.hudGlass);
    glass.position.set(16.55, F + 1.86, z);
    glass.lookAt(new THREE.Vector3(16.3, F + 1.2, z));
    g.add(glass);
    rbox(g, I.panelLight, [0.26, 0.12, 0.22], [16.3, F + 2.0, z], 0, 0.03).name = 'hud-projector';
  }

  // ---- overhead panel ----------------------------------------------------
  {
    const xa = 15.7;
    const xb = 17.02;
    const ya = 5.84;
    const yb = 5.4;
    const len = Math.hypot(xb - xa, yb - ya);
    const ang = Math.atan2(yb - ya, xb - xa);
    const oh = rbox(g, I.consoleLight, [len + 0.06, 0.09, 1.02], [(xa + xb) / 2, (ya + yb) / 2, 0], ang, 0.03);
    oh.name = 'overhead-panel';
    const n = new THREE.Vector3(Math.sin(ang), -Math.cos(ang), 0);
    const facePos = oh.position.clone().addScaledVector(n, 0.047);
    // canvas rows run fore-aft, annunciator rows towards the windshield
    const face = mesh(new THREE.PlaneGeometry(0.9, len - 0.04), new THREE.MeshBasicMaterial({ map: overheadTexture(), toneMapped: false }));
    face.position.copy(facePos);
    face.lookAt(facePos.clone().add(n));
    face.rotateZ(Math.PI);
    g.add(face);
    anchors.overhead = facePos.clone().addScaledVector(n, 0.08);
  }

  // ---- centre pedestal: dark panels, white-gripped thrust levers ----------
  {
    const x0 = 15.8;
    const x1 = 17.02;
    const top = F + 0.7;
    const halfW = 0.29;
    rbox(g, I.pedestal, [x1 - x0, top - F, halfW * 2], [(x0 + x1) / 2, (top + F) / 2, 0], 0, 0.03);
    const flat = (tex, w, d, x, z) => flatPlane(g, tex, w, d, new THREE.Vector3(x, top + 0.004, z));
    // aft pedestal: parking brake, cockpit door, RAT, transponder
    flat(aftPedestalTexture(), 0.54, 0.5, 16.08, 0);
    rbox(g, I.black, [0.05, 0.03, 0.16], [15.95, top + 0.03, -0.16], 0, 0.012).name = 'parking-brake';
    rbox(g, I.cutoff, [0.06, 0.03, 0.06], [16.12, top + 0.02, 0.12], 0, 0.01).name = 'rat-guard';
    // forward pedestal: radio panels either side of the throttle quadrant
    for (const sz of [1, -1]) {
      flat(radioPanelTexture(sz < 0 ? 'COM 1' : 'NAV / HF'), 0.2, 0.13, 16.68, sz * 0.18);
      // cursor-control device palm rests at the forward corners
      const ccd = mesh(new THREE.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), I.black);
      ccd.scale.set(0.075, 0.05, 0.065);
      ccd.position.set(16.9, top, sz * 0.19);
      g.add(ccd);
    }
    // throttle quadrant: slotted gate, two levers with white roller grips
    rbox(g, I.black, [0.32, 0.02, 0.15], [16.66, top + 0.01, 0], 0, 0.006);
    const gripGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.085, 20);
    gripGeo.rotateX(Math.PI / 2);
    for (const z of [-0.045, 0.045]) {
      const lever = box(g, I.metal, [0.025, 0.2, 0.02], [16.7, top + 0.1, z], 0.28);
      lever.name = 'thrust-lever';
      const grip = mesh(gripGeo, I.leverWhite);
      grip.position.set(16.67, top + 0.205, z);
      g.add(grip);
      // engine fuel cutoff switches (red) behind the levers
      rbox(g, I.cutoff, [0.05, 0.05, 0.05], [16.47, top + 0.03, z * 1.4], 0, 0.012);
    }
    // speedbrake (captain side) and flaps/slats lever (first officer side)
    box(g, I.metal, [0.018, 0.1, 0.018], [16.5, top + 0.06, -0.2], 0.2);
    rbox(g, I.leverWhite, [0.05, 0.045, 0.07], [16.49, top + 0.12, -0.2], 0, 0.015).name = 'speedbrake-lever';
    box(g, I.metal, [0.018, 0.1, 0.018], [16.5, top + 0.06, 0.2], 0.2);
    const flapKnob = mesh(new THREE.SphereGeometry(0.05, 18, 12), I.leverWhite);
    flapKnob.scale.set(1, 0.8, 1.1);
    flapKnob.position.set(16.49, top + 0.13, 0.2);
    flapKnob.name = 'flap-lever';
    g.add(flapKnob);
    anchors.pedestal = new THREE.Vector3(16.62, top + 0.3, 0);
  }

  // ---- observer seat folded on the bulkhead --------------------------------
  rbox(g, I.seatCream, [0.09, 0.5, 0.46], [DECK_BULKHEAD_X + 0.1, F + 0.78, 0.62], 0, 0.04);
  rbox(g, I.seatCream, [0.12, 0.42, 0.42], [DECK_BULKHEAD_X + 0.1, F + 1.3, 0.62], 0, 0.05);

  g.userData.anchors = anchors;
  g.userData.screens = screens;
  return g;
}
