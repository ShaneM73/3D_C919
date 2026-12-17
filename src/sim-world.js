import * as THREE from 'three';
import { createCloudTexture } from './textures.js';
import { AIRPORT } from './atc.js';

// ---------------------------------------------------------------------------
// The world the simulator flies in: sky, farmland, a made-up airfield with one
// marked runway, its lights and PAPI, a control tower and a scattered cloud
// layer. The aircraft never leaves the scene origin — the whole world is moved
// and turned around it instead, which keeps the model's own precision and lets
// the existing cameras work unchanged.
//
// World axes: +X north (runway 36), +Y up, +Z east.
// ---------------------------------------------------------------------------

const HORIZON = 0xd1eaf8;
const ZENITH = 0x3d7cc4;
const SIZE = 150000;
const DEG = Math.PI / 180;

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

// patchwork farmland that tiles seamlessly
function groundTexture(anisotropy) {
  const N = 1024;
  const c = canvas(N, N);
  const ctx = c.getContext('2d');
  const rand = rng(919);
  const palette = ['#6f8f52', '#7c9a58', '#5f8249', '#8aa160', '#99a468', '#b4ad74', '#6a8a57', '#547a46', '#a39a66', '#74925a'];
  ctx.fillStyle = '#6f8f52';
  ctx.fillRect(0, 0, N, N);
  const cells = 8;
  const cs = N / cells;
  for (let i = 0; i < cells; i++) {
    for (let j = 0; j < cells; j++) {
      // split each cell into strips of fields
      const vertical = rand() > 0.5;
      const parts = 2 + Math.floor(rand() * 4);
      for (let k = 0; k < parts; k++) {
        ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
        if (vertical) ctx.fillRect(i * cs + (k * cs) / parts, j * cs, cs / parts + 1, cs);
        else ctx.fillRect(i * cs, j * cs + (k * cs) / parts, cs, cs / parts + 1);
      }
    }
  }
  // woods and villages
  for (let k = 0; k < 90; k++) {
    const x = rand() * N;
    const y = rand() * N;
    const r = 6 + rand() * 22;
    ctx.fillStyle = rand() > 0.25 ? 'rgba(52,92,58,0.75)' : 'rgba(176,170,160,0.8)';
    for (const [dx, dy] of [[0, 0], [N, 0], [-N, 0], [0, N], [0, -N]]) {
      ctx.beginPath();
      ctx.ellipse(x + dx, y + dy, r, r * (0.5 + rand() * 0.5), rand() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // lanes along the field grid
  ctx.strokeStyle = 'rgba(210,205,188,0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= cells; i++) {
    ctx.beginPath();
    ctx.moveTo(i * cs, 0);
    ctx.lineTo(i * cs, N);
    ctx.moveTo(0, i * cs);
    ctx.lineTo(N, i * cs);
    ctx.stroke();
  }
  // grain
  const img = ctx.getImageData(0, 0, N, N);
  for (let p = 0; p < img.data.length; p += 4) {
    const n = (rand() - 0.5) * 16;
    img.data[p] += n;
    img.data[p + 1] += n;
    img.data[p + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(SIZE / 3200, SIZE / 3200);
  tex.anisotropy = anisotropy;
  return tex;
}

// broad light and dark regions multiplied over the tiles so the repeat does not show
function tintTexture() {
  const N = 256;
  const c = canvas(N, N);
  const ctx = c.getContext('2d');
  const rand = rng(36);
  ctx.fillStyle = 'rgb(198,198,192)';
  ctx.fillRect(0, 0, N, N);
  for (let k = 0; k < 80; k++) {
    const x = rand() * N;
    const y = rand() * N;
    const r = 12 + rand() * 44;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rand() > 0.5 ? 'rgba(120,150,132,0.6)' : 'rgba(255,248,205,0.6)');
    g.addColorStop(1, 'rgba(198,198,192,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // a river
  ctx.strokeStyle = 'rgba(96,150,205,0.95)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, N * 0.3);
  ctx.bezierCurveTo(N * 0.3, N * 0.2, N * 0.4, N * 0.6, N * 0.56, N * 0.585);
  ctx.bezierCurveTo(N * 0.78, N * 0.56, N * 0.85, N * 0.8, N, N * 0.74);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.channel = 0;
  return tex;
}

// runway surface with its paint. Canvas X runs north along the runway, canvas Y east.
function runwayTexture(length, width, anisotropy) {
  const W = 4096;
  const H = 128;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  const sx = W / length;
  const sy = H / width;
  const rand = rng(18);
  ctx.fillStyle = '#34373a';
  ctx.fillRect(0, 0, W, H);
  for (let k = 0; k < 2600; k++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(rand() * W, rand() * H, 2 + rand() * 26, 1);
  }
  const white = '#e9e9e4';
  const rect = (x, z, lx, lz) => ctx.fillRect(x * sx, (z + width / 2) * sy, lx * sx, lz * sy);
  ctx.fillStyle = white;
  // edge lines
  rect(0, -width / 2 + 0.6, length, 0.9);
  rect(0, width / 2 - 1.5, length, 0.9);
  // centreline: 30 m stripes, 20 m gaps
  for (let x = 110; x < length - 110; x += 50) rect(x, -0.45, 30, 0.9);
  for (const end of [0, 1]) {
    const at = (d) => (end ? length - d : d);
    const span = (d, len) => (end ? length - d - len : d);
    // threshold "piano keys"
    for (let k = 0; k < 6; k++) {
      for (const side of [-1, 1]) rect(span(6, 30), side * (2.4 + k * 3.3) - (side > 0 ? 0 : 1.8), 30, 1.8);
    }
    // aiming point blocks 400 m in, touchdown-zone bars every 150 m
    for (const side of [-1, 1]) rect(span(400, 45), side * 9 - (side > 0 ? 0 : 6), 45, 6);
    for (const [d, bars] of [
      [150, 3],
      [300, 3],
      [550, 2],
      [700, 2],
      [850, 1],
    ]) {
      for (let k = 0; k < bars; k++) {
        for (const side of [-1, 1]) rect(span(d, 22.5), side * (5 + k * 3) - (side > 0 ? 0 : 1.8), 22.5, 1.8);
      }
    }
    // runway number, read by the pilot landing towards it
    ctx.save();
    ctx.translate(at(54) * sx, H / 2);
    ctx.rotate(end ? -Math.PI / 2 : Math.PI / 2);
    ctx.scale(1, (sx / sy) * 1.0);
    ctx.font = `700 ${Math.round(15 * sy)}px Arial, Helvetica, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(end ? '18' : '36', 0, 0);
    ctx.restore();
    // rubber left by landing tyres
    const g = ctx.createLinearGradient(at(250) * sx, 0, at(950) * sx, 0);
    g.addColorStop(0, 'rgba(10,10,10,0)');
    g.addColorStop(0.3, 'rgba(10,10,10,0.5)');
    g.addColorStop(1, 'rgba(10,10,10,0)');
    ctx.fillStyle = g;
    for (const side of [-1, 1]) ctx.fillRect(Math.min(at(250), at(950)) * sx, (side * 4.2 + width / 2 - 2.2) * sy, 700 * sx, 4.4 * sy);
    ctx.fillStyle = white;
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

function flat(w, d, mat, order) {
  const g = new THREE.PlaneGeometry(w, d);
  g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, mat);
  m.renderOrder = order;
  m.frustumCulled = false;
  return m;
}

export function createSimWorld({ anisotropy = 8 } = {}) {
  const rw = AIRPORT.runway;
  const length = rw.x1 - rw.x0;
  const width = rw.halfWidth * 2;
  const group = new THREE.Group();
  group.name = 'simulator-world';
  group.matrixAutoUpdate = false;
  group.visible = false;

  // ---- sky dome, kept centred on the aircraft --------------------------------
  const domeGeo = new THREE.SphereGeometry(70000, 32, 20);
  const colors = [];
  const lo = new THREE.Color(HORIZON);
  const hi = new THREE.Color(ZENITH);
  const tmp = new THREE.Color();
  const pos = domeGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const t = Math.pow(Math.max(0, pos.getY(i) / 70000), 0.55);
    tmp.copy(lo).lerp(hi, t);
    colors.push(tmp.r, tmp.g, tmp.b);
  }
  domeGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const dome = new THREE.Mesh(
    domeGeo,
    new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false, depthTest: false })
  );
  dome.renderOrder = -30;
  dome.frustumCulled = false;
  group.add(dome);

  // ---- ground: drawn first and without depth so nothing on it can flicker ----
  const basic = (opts) => new THREE.MeshBasicMaterial({ depthWrite: false, depthTest: false, ...opts });
  group.add(
    flat(SIZE, SIZE, basic({ map: groundTexture(anisotropy), lightMap: tintTexture(), lightMapIntensity: Math.PI * 1.22 }), -25)
  );
  // airfield grass, taxiway, apron and runway
  const grass = flat(length + 1400, 1500, basic({ color: 0x7f9d63 }), -23);
  grass.position.set(rw.x0 + length / 2, 0, 250);
  group.add(grass);
  const paving = basic({ color: 0x55585b });
  const taxi = flat(length, 23, paving, -22);
  taxi.position.set(rw.x0 + length / 2, 0, 190);
  group.add(taxi);
  for (const x of [rw.x0 + 12, rw.x0 + 900, rw.x0 + length / 2, rw.x1 - 900, rw.x1 - 12]) {
    const link = flat(23, 170, paving, -22);
    link.position.set(x, 0, 105);
    group.add(link);
  }
  const apron = flat(900, 330, basic({ color: 0x66696b }), -22);
  apron.position.set(rw.x0 + length / 2, 0, 380);
  group.add(apron);
  const runway = flat(length, width, basic({ map: runwayTexture(length, width, anisotropy) }), -21);
  runway.position.set(rw.x0 + length / 2, 0, 0);
  group.add(runway);

  // ---- lights as constant-size points so they read from far away -------------
  const pts = [];
  const cols = [];
  const light = (x, y, z, r, g, b) => {
    pts.push(x, y, z);
    cols.push(r, g, b);
  };
  for (let x = rw.x0; x <= rw.x1; x += 60) {
    const amber = x > rw.x1 - 600;
    for (const side of [-1, 1]) light(x, 0.4, side * (rw.halfWidth + 1.5), 1, amber ? 0.8 : 1, amber ? 0.35 : 0.92);
  }
  for (let z = -rw.halfWidth; z <= rw.halfWidth; z += 3) {
    light(rw.x0 - 2, 0.4, z, 0.25, 1, 0.4);
    light(rw.x1 + 2, 0.4, z, 1, 0.2, 0.15);
  }
  // approach lighting: centreline barrettes and a crossbar 300 m out
  for (let d = 30; d <= 900; d += 30) for (const z of [-1.5, 0, 1.5]) light(rw.x0 - d, 0.6, z, 1, 1, 0.95);
  for (let z = -14; z <= 14; z += 2) light(rw.x0 - 300, 0.6, z, 1, 1, 0.95);
  const lightGeo = new THREE.BufferGeometry();
  lightGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  lightGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  const lights = new THREE.Points(
    lightGeo,
    new THREE.PointsMaterial({ size: 2.6, sizeAttenuation: false, vertexColors: true, fog: true, depthTest: false, depthWrite: false, toneMapped: false })
  );
  lights.renderOrder = -19;
  lights.frustumCulled = false;
  group.add(lights);

  // PAPI: four lights left of the runway beside the aiming point
  const PAPI_X = rw.x0 + 300;
  const papiGeo = new THREE.BufferGeometry();
  papiGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([0, 1, 2, 3].flatMap((i) => [PAPI_X, 0.8, -(rw.halfWidth + 15 + i * 9)]), 3)
  );
  const papiColors = new THREE.Float32BufferAttribute(new Float32Array(12), 3);
  papiGeo.setAttribute('color', papiColors);
  const papi = new THREE.Points(
    papiGeo,
    new THREE.PointsMaterial({ size: 6, sizeAttenuation: false, vertexColors: true, fog: false, depthTest: false, depthWrite: false, toneMapped: false })
  );
  papi.renderOrder = -18;
  papi.frustumCulled = false;
  group.add(papi);
  // the light nearest the runway turns white last
  const PAPI_ANGLES = [3.5, 3.17, 2.83, 2.5];
  let papiState = '';

  // ---- buildings ---------------------------------------------------------------
  const lambert = (color, extra = {}) => new THREE.MeshLambertMaterial({ color, ...extra });
  const box = (w, h, d, x, z, mat) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, h / 2, z);
    group.add(m);
    return m;
  };
  const midX = rw.x0 + length / 2;
  const concrete = lambert(0xcfd3d6);
  const glass = lambert(0x2f4a5c, { emissive: 0x0d1c26 });
  // control tower
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 5.6, 54, 20), concrete);
  shaft.position.set(midX - 260, 27, 470);
  const cab = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 8, 8, 20), glass);
  cab.position.set(midX - 260, 58, 470);
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 11.5, 1.6, 20), concrete);
  roof.position.set(midX - 260, 62.8, 470);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 14, 8), lambert(0xd94a3a));
  mast.position.set(midX - 260, 70.6, 470);
  group.add(shaft, cab, roof, mast);
  // terminal with a glazed front, and three hangars
  box(520, 17, 60, midX + 40, 590, concrete);
  box(524, 9, 3, midX + 40, 558.5, glass).position.y = 9;
  for (let k = 0; k < 3; k++) box(90, 26, 80, midX - 640 - k * 120, 520, lambert(k === 1 ? 0xb9c2c8 : 0xa9b4bb));
  for (let k = 0; k < 5; k++) box(38, 8 + (k % 3) * 5, 30, midX + 420 + k * 70, 640, lambert(0xc4bfb4));

  // ---- cloud layer above the circuit ---------------------------------------------
  const cloudTex = [createCloudTexture(4), createCloudTexture(5), createCloudTexture(6)];
  const rand = rng(2017);
  for (let k = 0; k < 70; k++) {
    const mat = new THREE.SpriteMaterial({
      map: cloudTex[k % 3],
      transparent: true,
      opacity: 0.5 + rand() * 0.4,
      depthWrite: false,
      fog: true,
    });
    const sp = new THREE.Sprite(mat);
    const a = rand() * Math.PI * 2;
    const r = 3000 + rand() * 42000;
    const size = 1400 + rand() * 3200;
    sp.position.set(Math.cos(a) * r - 4000, 1700 + rand() * 1900, Math.sin(a) * r - 3000);
    sp.scale.set(size, size * 0.42, 1);
    group.add(sp);
  }

  // soft shadow that stays on the ground under the aircraft (lives in the scene, not the world)
  const sc = canvas(128, 128);
  const sctx = sc.getContext('2d');
  const blob = (cx, cy, rx, ry) => {
    sctx.save();
    sctx.translate(cx, cy);
    sctx.scale(rx, ry);
    const g = sctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, 'rgba(0,0,0,0.85)');
    g.addColorStop(0.7, 'rgba(0,0,0,0.5)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    sctx.fillStyle = g;
    sctx.fillRect(-1, -1, 2, 2);
    sctx.restore();
  };
  blob(64, 64, 60, 7); // fuselage (canvas X = aircraft X)
  blob(60, 64, 12, 56); // wings
  blob(10, 64, 6, 20); // tailplane
  const shadowGeo = new THREE.PlaneGeometry(44, 42);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadow = new THREE.Mesh(
    shadowGeo,
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, opacity: 0.4, depthWrite: false, fog: false })
  );
  shadow.position.set(-1, 0.04, 0);
  shadow.visible = false;

  const mTrans = new THREE.Matrix4();
  const mRot = new THREE.Matrix4();
  const mPitch = new THREE.Matrix4();
  const euler = new THREE.Euler();

  /**
   * Place the world around the aircraft, which sits at the origin heading +X.
   * rideAlong = true also takes out pitch and bank (the cockpit view, where
   * the aircraft is left level in the scene and the horizon moves instead).
   */
  function update(s, rideAlong, eyeHeight = 4.5) {
    mTrans.makeTranslation(-s.x, -s.y, -s.z);
    group.matrix.makeRotationY(s.psi).multiply(mTrans);
    if (rideAlong) {
      // inverse of Rz(pitch)·Rx(bank)
      mRot.makeRotationFromEuler(euler.set(-s.phi, 0, 0)).multiply(mPitch.makeRotationZ(-s.theta));
      group.matrix.premultiply(mRot);
    }
    group.matrixWorldNeedsUpdate = true;
    dome.position.set(s.x, 0, s.z);
    shadow.visible = group.visible && !rideAlong && s.y < 160;
    shadow.position.y = 0.04 - s.y;
    shadow.material.opacity = 0.42 * (1 - s.y / 160);

    // PAPI colours from the angle the pilot's eye makes with the lights
    const dist = Math.max(1, PAPI_X - s.x);
    const angle = Math.atan2(s.y + eyeHeight, dist) / DEG;
    let key = '';
    for (let i = 0; i < 4; i++) key += angle > PAPI_ANGLES[i] ? 'w' : 'r';
    if (key !== papiState) {
      papiState = key;
      for (let i = 0; i < 4; i++) {
        if (key[i] === 'w') papiColors.setXYZ(i, 1, 1, 1);
        else papiColors.setXYZ(i, 1, 0.12, 0.1);
      }
      papiColors.needsUpdate = true;
    }
    return key;
  }

  return { group, shadow, update, horizon: new THREE.Color(HORIZON), getPapi: () => papiState };
}
