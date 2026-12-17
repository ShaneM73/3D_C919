import * as THREE from 'three';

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
    deckFloor: std(0x2b3138, 0.92, 0.02),
    panel: std(0x252c32, 0.62, 0.25),
    panelLight: std(0x3a434b, 0.58, 0.25),
    console: std(0x2f363d, 0.6, 0.22),
    pilotSeat: std(0x3d434a, 0.72, 0.05, { emissive: 0x111417, emissiveIntensity: 0.4 }),
    pilotSheep: std(0xb9b2a3, 0.95, 0),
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

function hudTexture() {
  return canvasTex(256, 192, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = '#6dff9c';
    ctx.fillStyle = '#6dff9c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(10, h * 0.55);
    ctx.lineTo(w - 10, h * 0.55 - 6);
    ctx.moveTo(w / 2 - 14, h / 2);
    ctx.arc(w / 2, h / 2, 7, Math.PI, 0);
    ctx.moveTo(w / 2 + 7, h / 2);
    ctx.lineTo(w / 2 + 18, h / 2);
    ctx.moveTo(w / 2 - 7, h / 2);
    ctx.lineTo(w / 2 - 18, h / 2);
    ctx.moveTo(w / 2, h / 2 - 7);
    ctx.lineTo(w / 2, h / 2 - 14);
    ctx.stroke();
    ctx.strokeRect(14, h * 0.35, 36, 22);
    ctx.strokeRect(w - 54, h * 0.35, 40, 22);
    ctx.font = 'bold 14px Arial';
    ctx.fillText('250', 19, h * 0.35 + 16);
    ctx.fillText('12000', w - 52, h * 0.35 + 16);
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

// Panel faces drawn as switch grids / control heads.
function switchPanelTexture({ w = 512, h = 512, cols = 8, rows = 10, title = '' } = {}) {
  return canvasTex(w, h, (ctx) => {
    ctx.fillStyle = '#2f373e';
    ctx.fillRect(0, 0, w, h);
    const cw = w / cols;
    const rh = h / rows;
    for (let r = 0; r < rows; r++) {
      ctx.strokeStyle = '#59646d';
      ctx.lineWidth = 2;
      ctx.strokeRect(4, r * rh + 4, w - 8, rh - 8);
      for (let c = 0; c < cols; c++) {
        const x = c * cw + cw / 2;
        const y = r * rh + rh / 2;
        if ((r * 7 + c * 3) % 5 === 0) {
          // dark push-button (quiet-dark)
          ctx.fillStyle = '#151a1e';
          ctx.fillRect(x - cw * 0.3, y - rh * 0.25, cw * 0.6, rh * 0.5);
          ctx.strokeStyle = '#7c8892';
          ctx.strokeRect(x - cw * 0.3, y - rh * 0.25, cw * 0.6, rh * 0.5);
        } else {
          ctx.fillStyle = '#c9d0d5';
          ctx.beginPath();
          ctx.arc(x, y, Math.min(cw, rh) * 0.16, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#e9edf0';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + Math.min(cw, rh) * 0.18, y - Math.min(cw, rh) * 0.18);
          ctx.stroke();
        }
      }
    }
    if (title) {
      ctx.fillStyle = '#e9edf0';
      ctx.font = 'bold 22px Arial';
      ctx.fillText(title, 12, 26);
    }
  });
}

function fcpTexture() {
  return canvasTex(1024, 128, (ctx, w, h) => {
    ctx.fillStyle = '#2c343b';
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
      ctx.fillRect(x - 70, 18, 140, 44);
      ctx.fillStyle = '#ffb347';
      ctx.font = 'bold 34px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(val, x, 52);
      ctx.fillStyle = '#d9e0e4';
      ctx.font = 'bold 18px Arial';
      ctx.fillText(label, x, 90);
      ctx.fillStyle = '#c8cfd4';
      ctx.beginPath();
      ctx.arc(x, 112, 13, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#151a1e';
    for (const fx of [0.22, 0.45, 0.7, 0.93]) {
      ctx.fillRect(fx * w - 26, 30, 52, 30);
      ctx.fillStyle = '#33e05a';
      ctx.fillRect(fx * w - 12, 34, 24, 4);
      ctx.fillStyle = '#151a1e';
    }
  });
}

function pedestalTexture() {
  return canvasTex(256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#2b3238';
    ctx.fillRect(0, 0, w, h);
    // radio / keyboard heads
    for (let k = 0; k < 3; k++) {
      const y = 20 + k * 120;
      ctx.fillStyle = '#0b1014';
      ctx.fillRect(18, y, w - 36, 34);
      ctx.fillStyle = '#ffb347';
      ctx.font = 'bold 22px monospace';
      ctx.fillText(k === 0 ? '118.350  121.500' : k === 1 ? 'XPDR 2000' : 'MKB', 26, y + 25);
      ctx.fillStyle = '#aeb8bf';
      for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 2; j++) {
          ctx.fillRect(22 + i * 36, y + 44 + j * 30, 28, 22);
        }
      }
    }
  });
}

// ---------------------------------------------------------------------------
// Flight deck
// ---------------------------------------------------------------------------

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
    // step from the cabin floor up to the flight deck
    box(g, I.deckFloor, [0.04, F - CABIN_FLOOR_Y, 1.2], [DECK_BULKHEAD_X, (F + CABIN_FLOOR_Y) / 2, 0]);
  }

  // ---- pilot seats ------------------------------------------------------
  const seatX = 16.22;
  for (const s of [1, -1]) {
    const z = s * 0.53;
    box(g, I.metal, [0.5, 0.03, 0.05], [seatX, F + 0.02, z - 0.16]);
    box(g, I.metal, [0.5, 0.03, 0.05], [seatX, F + 0.02, z + 0.16]);
    box(g, I.black, [0.36, 0.34, 0.3], [seatX, F + 0.2, z]);
    box(g, I.pilotSeat, [0.5, 0.12, 0.5], [seatX, F + 0.43, z]);
    const tilt = 0.17;
    const back = box(g, I.pilotSeat, [0.12, 0.82, 0.5], [seatX - 0.3 - Math.sin(tilt) * 0.41, F + 0.49 + Math.cos(tilt) * 0.41, z], tilt);
    back.name = 'pilot-seat-back';
    box(g, I.pilotSheep, [0.03, 0.5, 0.4], [seatX - 0.24 - Math.sin(tilt) * 0.35, F + 0.5 + Math.cos(tilt) * 0.35, z], tilt);
    box(g, I.pilotSeat, [0.12, 0.2, 0.32], [seatX - 0.3 - Math.sin(tilt) * 0.9, F + 0.49 + Math.cos(tilt) * 0.9, z], tilt);
    // armrests (outboard fixed, inboard folding)
    for (const a of [-1, 1]) box(g, I.armrest, [0.36, 0.05, 0.07], [seatX - 0.02, F + 0.7, z + a * 0.27]);
    // rudder pedals
    for (const a of [-0.12, 0.12]) {
      box(g, I.black, [0.05, 0.22, 0.1], [17.12, F + 0.2, z + a], -0.35);
    }
  }

  // ---- side consoles: side-stick, tiller, EFB ---------------------------
  const stickGrip = new THREE.CapsuleGeometry(0.03, 0.12, 4, 10);
  for (const s of [1, -1]) {
    const zi = 0.93;
    const x0 = 15.72;
    const x1 = 17.05;
    const top = F + 0.68;
    const zo = Math.min(sideZ((x0 + x1) / 2, top) - 0.05, 1.62);
    box(g, I.console, [x1 - x0, top - F, zo - zi], [(x0 + x1) / 2, (top + F) / 2, s * ((zi + zo) / 2)]);
    box(g, I.panelLight, [x1 - x0 - 0.06, 0.01, zo - zi - 0.06], [(x0 + x1) / 2, top + 0.005, s * ((zi + zo) / 2)]);
    // side-stick: boot + angled pistol grip
    const sx = 16.78;
    const sz = s * 1.06;
    const boot = mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.05, 16), I.black);
    boot.position.set(sx, top + 0.03, sz);
    g.add(boot);
    const grip = mesh(stickGrip, I.grip);
    grip.position.set(sx + 0.03, top + 0.13, sz);
    grip.rotation.set(s * 0.1, 0, -0.28);
    g.add(grip);
    box(g, I.warning, [0.025, 0.012, 0.02], [sx + 0.07, top + 0.21, sz]);
    if (s < 0) anchors.sidestick = new THREE.Vector3(sx, top + 0.2, sz);
    // nose-wheel steering tiller
    const tiller = mesh(new THREE.TorusGeometry(0.05, 0.012, 8, 20), I.black);
    tiller.rotation.x = Math.PI / 2;
    tiller.position.set(16.42, top + 0.03, s * 1.12);
    g.add(tiller);
    // electronic flight bag on the sidewall, angled to the pilot
    const efbZ = Math.min(sideZ(16.05, F + 1.05) - 0.1, 1.56);
    const efbPos = new THREE.Vector3(16.05, F + 1.05, s * efbZ);
    const pilot = new THREE.Vector3(16.3, F + 1.05, s * 0.53);
    const efbFrame = mesh(new THREE.BoxGeometry(0.27, 0.2, 0.02), I.black);
    efbFrame.position.copy(efbPos);
    efbFrame.lookAt(pilot);
    g.add(efbFrame);
    const efb = mesh(new THREE.PlaneGeometry(0.24, 0.17), new THREE.MeshBasicMaterial({ map: efbTexture(), toneMapped: false }));
    efb.position.copy(efbPos).addScaledVector(pilot.clone().sub(efbPos).normalize(), 0.012);
    efb.lookAt(pilot);
    g.add(efb);
    // fold-out table stowed under the side window
    box(g, I.panelLight, [0.36, 0.02, 0.24], [16.62, F + 0.74, s * (zi + 0.12)]);
  }

  // ---- main instrument panel: five displays in a T ----------------------
  const tilt = 0.24;
  const panelX = 17.3;
  const panelY0 = F + 0.32;
  const panelY1 = F + 1.08;
  const panelMidY = (panelY0 + panelY1) / 2;
  const panelH = panelY1 - panelY0;
  const panelW = 2.0;
  const panel = box(g, I.panel, [0.06, panelH, panelW], [panelX, panelMidY, 0], -tilt);
  panel.name = 'main-instrument-panel';
  // vectors along the panel face (normal points to the pilots)
  const up = new THREE.Vector3(Math.sin(tilt), Math.cos(tilt), 0);
  const normal = new THREE.Vector3(-Math.cos(tilt), Math.sin(tilt), 0);
  const faceCenter = new THREE.Vector3(panelX, panelMidY, 0).addScaledVector(normal, 0.032);
  const onPanel = (v, z, out = 0.002) =>
    faceCenter.clone().addScaledVector(up, v).addScaledVector(normal, out).add(new THREE.Vector3(0, 0, z));
  const dispW = 0.36;
  const dispH = 0.245;
  const displayDefs = [
    ['pfd', 0.83],
    ['nd', 0.43],
    ['nd', -0.43],
    ['pfd', -0.83],
  ];
  const tex = { pfd: pfdTexture(), nd: ndTexture(), eicas: eicasTexture(), sys: systemsTexture() };
  const screens = [];
  const addScreen = (kind, pos, nrm) => {
    const frame = mesh(new THREE.PlaneGeometry(dispW + 0.04, dispH + 0.04), I.black);
    frame.position.copy(pos);
    frame.lookAt(pos.clone().add(nrm));
    g.add(frame);
    const scr = mesh(
      new THREE.PlaneGeometry(dispW, dispH),
      new THREE.MeshBasicMaterial({ map: tex[kind], toneMapped: false })
    );
    scr.position.copy(pos).addScaledVector(nrm, 0.003);
    scr.lookAt(scr.position.clone().add(nrm));
    scr.name = `display-${kind}`;
    g.add(scr);
    screens.push(scr);
    return scr;
  };
  for (const [kind, z] of displayDefs) {
    // centre pair shows the engine indications on one side by default
    const k = kind === 'nd' && z < 0 ? 'eicas' : kind;
    addScreen(k, onPanel(0.1, z), normal);
  }
  anchors.panel = onPanel(0.1 + dispH / 2 + 0.03, 0.83);
  // centre column: standby instrument and landing-gear lever
  const stby = mesh(new THREE.PlaneGeometry(0.1, 0.1), new THREE.MeshBasicMaterial({ map: pfdTexture(), toneMapped: false }));
  stby.position.copy(onPanel(0.17, 0.08, 0.006));
  stby.lookAt(stby.position.clone().add(normal));
  g.add(stby);
  const gearBase = onPanel(0.02, -0.12, 0.01);
  box(g, I.black, [0.02, 0.14, 0.05], gearBase.toArray(), -tilt);
  const gearKnob = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 18), I.metal);
  gearKnob.position.copy(onPanel(0.04, -0.12, 0.07));
  gearKnob.rotation.z = Math.PI / 2 - tilt;
  g.add(gearKnob);
  // fifth display, low in the centre: systems synoptics / checklists
  const lowerTilt = 0.42;
  const lowerNormal = new THREE.Vector3(-Math.cos(lowerTilt), Math.sin(lowerTilt), 0);
  const lowerPos = new THREE.Vector3(17.2, F + 0.62, 0);
  box(g, I.panel, [0.34, 0.06, 0.46], [17.22, F + 0.6, 0], -(Math.PI / 2 - lowerTilt));
  const lowerScreen = addScreen('sys', lowerPos.clone().addScaledVector(lowerNormal, 0.035), lowerNormal);
  lowerScreen.name = 'display-lower-centre';

  // ---- glareshield: flight control panel, EFIS panels, master lights -----
  const gsY = panelY1 + 0.02;
  box(g, I.panel, [0.42, 0.07, 2.02], [panelX + 0.08, gsY + 0.02, 0]);
  const fcp = mesh(new THREE.PlaneGeometry(0.72, 0.09), new THREE.MeshBasicMaterial({ map: fcpTexture(), toneMapped: false }));
  fcp.position.set(panelX - 0.13, gsY, 0);
  fcp.rotation.set(0, -Math.PI / 2, 0);
  g.add(fcp);
  box(g, I.panelLight, [0.02, 0.1, 0.76], [panelX - 0.12, gsY, 0]);
  const efisTex = switchPanelTexture({ w: 256, h: 64, cols: 6, rows: 1 });
  for (const s of [1, -1]) {
    const efis = mesh(new THREE.PlaneGeometry(0.3, 0.08), new THREE.MeshBasicMaterial({ map: efisTex, toneMapped: false }));
    efis.position.set(panelX - 0.125, gsY, s * 0.6);
    efis.rotation.set(0, -Math.PI / 2, 0);
    g.add(efis);
    box(g, I.warning, [0.02, 0.035, 0.06], [panelX - 0.125, gsY + 0.018, s * 0.86]);
    box(g, I.caution, [0.02, 0.035, 0.06], [panelX - 0.125, gsY - 0.022, s * 0.86]);
  }
  anchors.glareshield = new THREE.Vector3(panelX - 0.12, gsY + 0.08, 0);

  // ---- head-up display: combiner glass + overhead projector ---------------
  const hudTex = hudTexture();
  for (const s of [1, -1]) {
    const z = s * 0.53;
    const comb = mesh(
      new THREE.PlaneGeometry(0.2, 0.15),
      new THREE.MeshBasicMaterial({
        map: hudTex,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      })
    );
    comb.position.set(16.66, F + 1.4, z);
    comb.lookAt(new THREE.Vector3(16.2, F + 1.25, z));
    g.add(comb);
    const glass = mesh(new THREE.PlaneGeometry(0.21, 0.16), I.hudGlass);
    glass.position.copy(comb.position);
    glass.rotation.copy(comb.rotation);
    g.add(glass);
    box(g, I.black, [0.02, 0.02, 0.22], [16.66, F + 1.49, z]);
    const proj = box(g, I.panel, [0.26, 0.14, 0.2], [16.32, F + 2.05, z]);
    proj.name = 'hud-projector';
    box(g, I.black, [0.02, 0.36, 0.03], [16.5, F + 1.8, z], -0.7);
  }

  // ---- overhead panel (forward + aft sections) --------------------------
  {
    const xa = 15.72;
    const xb = 16.94;
    const ya = 5.84;
    const yb = 5.43;
    const len = Math.hypot(xb - xa, yb - ya);
    const ang = Math.atan2(yb - ya, xb - xa);
    const ohTex = switchPanelTexture({ w: 512, h: 768, cols: 7, rows: 12 });
    const oh = mesh(new THREE.BoxGeometry(len, 0.07, 0.86), I.panel);
    oh.position.set((xa + xb) / 2, (ya + yb) / 2, 0);
    oh.rotation.z = ang;
    g.add(oh);
    const face = mesh(new THREE.PlaneGeometry(len - 0.04, 0.8), new THREE.MeshBasicMaterial({ map: ohTex, toneMapped: false }));
    // place the face on the underside of the slab
    const n = new THREE.Vector3(Math.sin(ang), -Math.cos(ang), 0);
    face.position.copy(oh.position).addScaledVector(n, 0.037);
    face.lookAt(face.position.clone().add(n));
    face.rotateZ(Math.PI / 2);
    g.add(face);
    anchors.overhead = oh.position.clone().addScaledVector(n, 0.1);
  }

  // ---- centre pedestal ---------------------------------------------------
  {
    const x0 = 15.82;
    const x1 = 17.02;
    const top = F + 0.7;
    box(g, I.console, [x1 - x0, top - F, 0.44], [(x0 + x1) / 2, (top + F) / 2, 0]);
    const pt = mesh(new THREE.PlaneGeometry(0.4, 0.5), new THREE.MeshBasicMaterial({ map: pedestalTexture(), toneMapped: false }));
    pt.rotation.set(-Math.PI / 2, 0, -Math.PI / 2);
    pt.position.set(x0 + 0.28, top + 0.004, 0);
    g.add(pt);
    // throttle quadrant
    box(g, I.panelLight, [0.36, 0.06, 0.4], [16.58, top + 0.03, 0]);
    for (const z of [-0.06, 0.06]) {
      const lever = box(g, I.metal, [0.025, 0.17, 0.025], [16.55, top + 0.12, z], 0.35);
      lever.name = 'thrust-lever';
      box(g, I.black, [0.06, 0.035, 0.09], [16.52, top + 0.2, z]);
    }
    // speedbrake (left) and flap (right) levers
    box(g, I.metal, [0.02, 0.12, 0.02], [16.42, top + 0.09, 0.165], 0.2);
    box(g, I.grip, [0.06, 0.03, 0.06], [16.4, top + 0.15, 0.165]);
    box(g, I.metal, [0.02, 0.12, 0.02], [16.42, top + 0.09, -0.165], 0.2);
    box(g, I.panelLight, [0.05, 0.05, 0.08], [16.4, top + 0.15, -0.165]);
    // parking brake
    box(g, I.warning, [0.04, 0.04, 0.05], [15.98, top + 0.03, -0.12]);
    anchors.pedestal = new THREE.Vector3(16.5, top + 0.24, 0);
  }

  // ---- observer seat folded on the bulkhead ------------------------------
  box(g, I.pilotSeat, [0.08, 0.5, 0.44], [DECK_BULKHEAD_X + 0.1, F + 0.75, 0.62]);
  box(g, I.pilotSeat, [0.12, 0.42, 0.4], [DECK_BULKHEAD_X + 0.1, F + 1.25, 0.62]);

  g.userData.anchors = anchors;
  g.userData.screens = screens;
  return g;
}
