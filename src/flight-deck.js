import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { FLOOR_Y, fuselageAt, fuselageSideZAt, skinPoint } from './fuselage.js';
import { COCKPIT_PANES } from './textures.js';
import {
  Panel,
  PartBatch,
  createPartDefs,
  createSurfaceTextures,
  canvasTex,
  outerDisplayTexture,
  engineDisplayTexture,
  navDisplayTexture,
  lowerDisplayTexture,
  standbyTexture,
  radioDisplayTexture,
  efbTexture,
} from './deck-art.js';

// ---------------------------------------------------------------------------
// C919 flight deck.
//
// Aircraft axes (metres): X forward, Y up, Z to starboard — the captain sits
// at −Z. The pilots' design eye point is set from the glazing: 0.34 m above
// the windshield sill line and just behind the A-pillars, which gives about
// 15° of downward view over the nose and puts the eye 1.26 m above the floor.
//
// Layout and colours follow photographs of the delivered aircraft: warm grey
// lining, tan leather seats under grey sheepskin, beige side consoles with
// dark tops, a dark-brown main panel with four 15.4 in displays under a black
// glareshield, the fifth display between two keyboards ahead of the thrust
// levers, a dark overhead panel and a long dark pedestal with ivory knobs.
// Sizes of furniture, legends and switch counts are representative only.
// ---------------------------------------------------------------------------

const F = FLOOR_Y;
export const DECK = {
  floor: F,
  bulkheadX: 15.9,
  seatX: 17.2,
  seatZ: 0.53,
  eye: [17.27, 4.72, 0.53],
};

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UZ = V(0, 0, 1);
const lerp = (a, b, t) => a + (b - a) * t;

function mesh(geo, mat, name) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = false;
  m.receiveShadow = false;
  m.userData.noOcclude = true;
  if (name) m.name = name;
  return m;
}

function rbox(parent, mat, [w, h, d], [x, y, z], { rx = 0, ry = 0, rz = 0, r = 0.02, name } = {}) {
  const rad = Math.min(r, w / 2.02, h / 2.02, d / 2.02);
  const m = mesh(new RoundedBoxGeometry(w, h, d, 3, rad), mat, name);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
}

function box(parent, mat, [w, h, d], [x, y, z], { rx = 0, ry = 0, rz = 0, name } = {}) {
  const m = mesh(new THREE.BoxGeometry(w, h, d), mat, name);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
}

const Y_AXIS = V(0, 1, 0);
function rod(parent, mat, a, b, r0, r1 = r0, seg = 12) {
  const dir = b.clone().sub(a);
  const len = dir.length();
  const m = mesh(new THREE.CylinderGeometry(r1, r0, len, seg), mat);
  m.position.copy(a).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(Y_AXIS, dir.normalize());
  parent.add(m);
  return m;
}

// textured plane placed by its reader frame (u right, v up, normal = u × v)
function plane(parent, mat, w, h, center, u, v, lift = 0) {
  const uu = u.clone().normalize();
  const vv = v.clone().normalize();
  const n = new THREE.Vector3().crossVectors(uu, vv);
  const m = mesh(new THREE.PlaneGeometry(w, h), mat);
  m.matrixAutoUpdate = false;
  m.matrix.makeBasis(uu, vv, n).setPosition(center.clone().addScaledVector(n, lift));
  parent.add(m);
  return m;
}

// lumpy rounded box for sheepskin covers
function fluffyBox(w, h, d, r, amp) {
  const g = new RoundedBoxGeometry(w, h, d, 6, Math.min(r, w / 2.02, h / 2.02, d / 2.02));
  const pos = g.attributes.position;
  const nor = g.attributes.normal;
  const hash = (x, y, z) => {
    const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
    return s - Math.floor(s);
  };
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const k = hash(Math.round(x * 300), Math.round(y * 300), Math.round(z * 300));
    const a = (k - 0.4) * amp;
    pos.setXYZ(i, x + nor.getX(i) * a, y + nor.getY(i) * a, z + nor.getZ(i) * a);
  }
  return g;
}

function createDeckMaterials(T) {
  const std = (p) => new THREE.MeshStandardMaterial(p);
  const phys = (p) => new THREE.MeshPhysicalMaterial(p);
  return {
    floor: std({ color: 0x2b2e32, roughness: 0.96, bumpMap: T.carpet, bumpScale: 1.4 }),
    beige: std({ color: 0xcbc0aa, roughness: 0.6, bumpMap: T.plastic, bumpScale: 0.5, emissive: 0x2a261e, emissiveIntensity: 0.28 }),
    taupe: std({ color: 0x7b7166, roughness: 0.72, bumpMap: T.leather, bumpScale: 0.7 }),
    brown: std({ color: 0x40372f, roughness: 0.64, metalness: 0.04, bumpMap: T.plastic, bumpScale: 0.45, emissive: 0x0f0c0a, emissiveIntensity: 0.4 }),
    brownDark: std({ color: 0x2a2420, roughness: 0.72, emissive: 0x0a0807, emissiveIntensity: 0.4 }),
    coaming: std({ color: 0x191817, roughness: 0.97 }),
    leather: std({ color: 0xc3b399, roughness: 0.48, bumpMap: T.leather, bumpScale: 1.6, emissive: 0x2e281e, emissiveIntensity: 0.22 }),
    wool: phys({
      color: 0xffffff,
      map: T.woolColor,
      bumpMap: T.wool,
      bumpScale: 7,
      roughness: 1,
      sheen: 1,
      sheenRoughness: 0.8,
      sheenColor: new THREE.Color(0xe9e3d7),
      emissive: 0x24221e,
      emissiveIntensity: 0.25,
    }),
    black: std({ color: 0x111213, roughness: 0.55, metalness: 0.15 }),
    rubber: std({ color: 0x17181a, roughness: 0.88 }),
    metal: std({ color: 0xa9afb4, roughness: 0.3, metalness: 0.88 }),
    satin: std({ color: 0x918d86, roughness: 0.42, metalness: 0.55 }),
    ceiling: std({ color: 0xbab4a9, roughness: 0.82, bumpMap: T.plastic, bumpScale: 0.3, emissive: 0x282620, emissiveIntensity: 0.3, side: THREE.DoubleSide }),
    belt: std({ color: 0x191a1c, roughness: 0.92, bumpMap: T.carpet, bumpScale: 1.0 }),
    white: std({ color: 0xe5e2d9, roughness: 0.42, emissive: 0x2a2926, emissiveIntensity: 0.25 }),
    red: std({ color: 0xc0241f, roughness: 0.45, emissive: 0x4a0a08, emissiveIntensity: 0.5 }),
    glass: phys({ color: 0x06090c, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.14, depthWrite: false }),
    frame: std({ color: 0x4a443d, roughness: 0.7 }),
  };
}

// ---------------------------------------------------------------------------
// Pilot seat: tan leather shell, grey sheepskin on the pan and backrest,
// armrests, five-point harness lying on the cushion.
// ---------------------------------------------------------------------------

function buildPilotSeat(g, M, x, z) {
  const inboard = -Math.sign(z);
  // floor tracks and base
  for (const dz of [-0.16, 0.16]) box(g, M.satin, [0.9, 0.025, 0.035], [x - 0.12, F + 0.013, z + dz]);
  rbox(g, M.black, [0.4, 0.24, 0.36], [x, F + 0.15, z], { r: 0.04 });
  // pan with raised side bolsters
  rbox(g, M.leather, [0.5, 0.11, 0.5], [x, F + 0.34, z], { r: 0.045 });
  for (const dz of [-0.225, 0.225]) rbox(g, M.leather, [0.46, 0.1, 0.07], [x, F + 0.42, z + dz], { r: 0.035 });
  const cushion = mesh(fluffyBox(0.47, 0.1, 0.41, 0.045, 0.02), M.wool, 'seat-sheepskin');
  cushion.position.set(x + 0.01, F + 0.43, z);
  g.add(cushion);
  // backrest
  const tilt = 0.17;
  const hx = (h) => x - 0.255 - Math.sin(tilt) * h;
  const hy = (h) => F + 0.42 + Math.cos(tilt) * h;
  rbox(g, M.leather, [0.13, 0.78, 0.48], [hx(0.4), hy(0.4), z], { rz: tilt, r: 0.055 });
  for (const dz of [-0.215, 0.215]) {
    rbox(g, M.leather, [0.17, 0.6, 0.07], [hx(0.36) + 0.045, hy(0.36), z + dz], { rz: tilt, r: 0.033 });
  }
  const back = mesh(fluffyBox(0.085, 0.64, 0.38, 0.04, 0.02), M.wool, 'seat-sheepskin');
  back.position.set(hx(0.38) + 0.075, hy(0.38), z);
  back.rotation.z = tilt;
  g.add(back);
  rbox(g, M.leather, [0.13, 0.22, 0.3], [hx(0.9) + 0.01, hy(0.9), z], { rz: tilt, r: 0.05 });
  // armrests: outboard down, inboard folded up beside the backrest
  rbox(g, M.leather, [0.36, 0.06, 0.075], [x - 0.02, F + 0.66, z - inboard * 0.29], { r: 0.028 });
  rbox(g, M.black, [0.04, 0.2, 0.04], [x - 0.14, F + 0.56, z - inboard * 0.29], { r: 0.012 });
  rbox(g, M.leather, [0.07, 0.36, 0.075], [hx(0.4) + 0.06, hy(0.42), z + inboard * 0.3], { rz: tilt, r: 0.028 });
  // harness: lap belt halves and buckle resting on the sheepskin
  rbox(g, M.belt, [0.05, 0.012, 0.2], [x + 0.02, F + 0.492, z - 0.09], { ry: 0.5, r: 0.004 });
  rbox(g, M.belt, [0.05, 0.012, 0.16], [x + 0.1, F + 0.49, z + 0.1], { ry: -0.7, r: 0.004 });
  rbox(g, M.satin, [0.06, 0.016, 0.05], [x + 0.06, F + 0.5, z + 0.01], { ry: 0.3, r: 0.006 });
  rbox(g, M.belt, [0.02, 0.5, 0.045], [hx(0.5) + 0.125, hy(0.5), z - 0.11], { rz: tilt, r: 0.004 });
  rbox(g, M.belt, [0.02, 0.5, 0.045], [hx(0.5) + 0.125, hy(0.5), z + 0.11], { rz: tilt, r: 0.004 });
}

// ---------------------------------------------------------------------------
// Overhead panel artwork (reader looks up with aft at the top)
// ---------------------------------------------------------------------------

function buildOverheadPanel() {
  const P = new Panel(0.8, 1.16, { ppm: 1000, bg: '#26262a' });
  const L0 = 0.006;
  const L1 = 0.232;
  const C0 = 0.238;
  const C1 = 0.562;
  const R0 = 0.568;
  const R1 = 0.794;
  const row = (us, v, fn) => us.forEach((u, i) => fn(u, v, i));

  // ---- centre column ------------------------------------------------------
  P.frame(C0, 0.985, C1, 1.154, { title: 'FUEL' });
  P.button(0.275, 1.05, { size: 0.026, lit: 'white', sub: true });
  P.button(0.525, 1.05, { size: 0.026, sub: true });
  row([0.335, 0.4, 0.465], 1.055, (u, v) => P.paddle(u, v, { lean: -0.35 }));
  P.line([[0.3, 1.012], [0.5, 1.012]]).line([[0.335, 1.012], [0.335, 1.03]]).line([[0.4, 1.012], [0.4, 1.03]]).line([[0.465, 1.012], [0.465, 1.03]]);
  P.label(0.335, 1.0, 'L PUMP', 0.0055).label(0.4, 1.0, 'CTR', 0.0055).label(0.465, 1.0, 'R PUMP', 0.0055);

  P.frame(C0, 0.745, C1, 0.979, { title: 'ELEC' });
  P.button(0.4, 0.925, { size: 0.024, sub: true, label: '' });
  P.label(0.4, 0.951, 'APU GEN', 0.0055);
  const gens = [0.268, 0.312, 0.356, 0.4, 0.444, 0.488, 0.532];
  P.line([[0.268, 0.885], [0.532, 0.885]]).line([[0.4, 0.912], [0.4, 0.885]]);
  gens.forEach((u, i) => {
    P.line([[u, 0.885], [u, 0.858]]);
    P.button(u, 0.842, { size: 0.022, lit: i === 3 ? null : 'white' });
  });
  ['BAT 1', 'GEN 1', 'TIE', 'AC ESS', 'TIE', 'GEN 2', 'BAT 2'].forEach((t, i) => P.label(gens[i], 0.82, t, 0.005));
  P.line([[0.268, 0.8], [0.532, 0.8]]);
  row([0.3, 0.366, 0.434, 0.5], 0.775, (u, v, i) => P.button(u, v, { size: 0.02, sub: i % 2 === 0 }));

  P.frame(C0, 0.505, C1, 0.739, { title: 'HYD' });
  row([0.29, 0.355, 0.445, 0.51], 0.685, (u, v) => P.button(u, v, { size: 0.023, sub: true }));
  P.button(0.4, 0.635, { size: 0.023 });
  P.line([[0.29, 0.662], [0.29, 0.61], [0.51, 0.61], [0.51, 0.662]]).line([[0.4, 0.622], [0.4, 0.61]]);
  row([0.345, 0.4, 0.455], 0.565, (u, v) => P.button(u, v, { size: 0.022, lit: 'white' }));
  P.guard(0.283, 0.56, { label: 'RAT' }).guard(0.517, 0.56, { label: 'PTU' });
  P.line([[0.345, 0.588], [0.345, 0.61]]).line([[0.455, 0.588], [0.455, 0.61]]);
  P.label(0.29, 0.712, 'SYS 1', 0.0052).label(0.4, 0.662, 'SYS 2', 0.0052).label(0.51, 0.712, 'SYS 3', 0.0052);

  P.frame(C0, 0.265, C1, 0.499, { title: 'AIR  ·  BLEED' });
  row([0.325, 0.4, 0.475], 0.435, (u, v) => P.paddle(u, v, { lean: 0.3 }));
  P.label(0.325, 0.47, 'PACK 1', 0.0052).label(0.4, 0.47, 'X BLEED', 0.0052).label(0.475, 0.47, 'PACK 2', 0.0052);
  row([0.275, 0.33, 0.47, 0.525], 0.365, (u, v, i) => P.button(u, v, { size: 0.021, lit: i % 3 === 0 ? 'white' : null, sub: true }));
  P.knob(0.4, 0.36, { kind: 'knobBlackLg', r: 0.02 });
  row([0.345, 0.455], 0.3, (u, v) => P.paddle(u, v, { lean: -0.3 }));
  P.label(0.345, 0.277, 'ENG 1', 0.0052).label(0.455, 0.277, 'ENG 2', 0.0052);

  P.frame(C0, 0.006, C1, 0.259, { title: 'EXT LT  ·  SIGNS' });
  row([0.275, 0.3375, 0.4, 0.4625, 0.525], 0.19, (u, v, i) => P.paddle(u, v, { lean: i % 2 ? 0.34 : -0.34 }));
  ['STROBE', 'BEACON', 'NAV', 'LOGO', 'WING'].forEach((t, i) => P.label(0.275 + i * 0.0625, 0.222, t, 0.005));
  row([0.275, 0.3375, 0.4, 0.4625, 0.525], 0.115, (u, v, i) => P.paddle(u, v, { lean: i % 2 ? -0.3 : 0.3 }));
  ['LAND L', 'LAND R', 'TAXI', 'RWY', 'SEAT BELT'].forEach((t, i) => P.label(0.275 + i * 0.0625, 0.082, t, 0.005));
  row([0.29, 0.345, 0.4, 0.455, 0.51], 0.04, (u, v) => P.toggle(u, v, { lean: 0.4 }));

  // ---- left column --------------------------------------------------------
  P.frame(L0, 0.905, L1, 1.154);
  P.label(0.06, 1.13, 'CB RESET', 0.006).label(0.165, 1.13, 'PROBE HEAT', 0.006);
  row([0.04, 0.09], 1.09, (u, v) => P.button(u, v, { size: 0.03, sub: true }));
  P.button(0.165, 1.09, { size: 0.03 });
  P.label(0.118, 1.035, 'WINDOW HEAT', 0.0058);
  row([0.05, 0.118, 0.186], 0.99, (u, v, i) => P.button(u, v, { size: 0.028, lit: i ? 'white' : null }));
  P.line([[0.02, 1.052], [0.215, 1.052]]);

  P.frame(L0, 0.625, L1, 0.899);
  P.button(0.05, 0.84, { size: 0.027, sub: true, label: 'CVR' });
  P.guard(0.118, 0.838, { label: 'ELT' });
  P.knob(0.19, 0.84, { kind: 'knobBlack', label: 'TEST', r: 0.014 });
  P.line([[0.02, 0.775], [0.215, 0.775]]);
  row([0.05, 0.118, 0.186], 0.72, (u, v, i) => P.button(u, v, { size: 0.026, sub: i !== 1, lit: i === 1 ? 'white' : null }));
  P.label(0.118, 0.752, 'OXYGEN', 0.0058);
  P.guard(0.186, 0.66, { label: '' });
  P.toggle(0.06, 0.66, { label: 'CREW', lean: 0.4 });

  P.frame(L0, 0.325, L1, 0.619, { title: 'ANTI ICE' });
  row([0.05, 0.118, 0.186], 0.535, (u, v, i) => P.paddle(u, v, { lean: i === 1 ? -0.35 : 0.35 }));
  P.label(0.05, 0.57, 'WING', 0.0052).label(0.118, 0.57, 'ENG 1', 0.0052).label(0.186, 0.57, 'ENG 2', 0.0052);
  row([0.05, 0.118, 0.186], 0.445, (u, v) => P.button(u, v, { size: 0.024, sub: true }));
  row([0.07, 0.165], 0.37, (u, v) => P.knob(u, v, { kind: 'knobIvory', r: 0.014 }));

  P.frame(L0, 0.006, L1, 0.319, { title: 'WIPER  ·  INT LT' });
  row([0.05, 0.118, 0.186], 0.235, (u, v, i) => P.paddle(u, v, { lean: i ? 0.32 : -0.32 }));
  row([0.06, 0.175], 0.15, (u, v) => P.knob(u, v, { kind: 'knobIvoryLg', r: 0.02 }));
  P.label(0.06, 0.115, 'DOME', 0.0052).label(0.175, 0.115, 'OVHD', 0.0052);
  row([0.04, 0.09, 0.14], 0.05, (u, v) => P.toggle(u, v, { lean: -0.4 }));
  P.guard(0.196, 0.045, {});

  // ---- right column -------------------------------------------------------
  P.frame(R0, 0.905, R1, 1.154);
  P.label(0.681, 1.13, 'MAINT', 0.006);
  row([0.62, 0.681, 0.742], 1.085, (u, v, i) => P.button(u, v, { size: 0.026, sub: i !== 2 }));
  P.line([[0.585, 1.045], [0.778, 1.045]]);
  row([0.62, 0.742], 0.985, (u, v) => P.knob(u, v, { kind: 'knobBlack', r: 0.014 }));
  P.button(0.681, 0.985, { size: 0.024, lit: 'white' });

  P.frame(R0, 0.625, R1, 0.899, { title: 'FIRE' });
  P.guard(0.62, 0.825, { label: 'ENG 1' }).guard(0.681, 0.825, { label: 'APU' }).guard(0.742, 0.825, { label: 'ENG 2' });
  row([0.62, 0.681, 0.742], 0.765, (u, v) => P.button(u, v, { size: 0.022, sub: true }));
  P.line([[0.585, 0.728], [0.778, 0.728]]);
  row([0.62, 0.681, 0.742], 0.68, (u, v, i) => P.button(u, v, { size: 0.024, lit: i === 1 ? null : 'white' }));
  P.label(0.681, 0.648, 'CARGO SMOKE', 0.0055);

  P.frame(R0, 0.325, R1, 0.619, { title: 'APU  ·  ENG START' });
  P.button(0.62, 0.54, { size: 0.028, lit: 'white', label: 'MASTER' });
  P.button(0.681, 0.54, { size: 0.028, sub: true, label: 'START' });
  P.guard(0.745, 0.537, {});
  row([0.632, 0.73], 0.44, (u, v) => P.paddle(u, v, { lean: 0.35 }));
  P.label(0.632, 0.475, 'ENG 1', 0.0052).label(0.73, 0.475, 'ENG 2', 0.0052);
  P.knob(0.681, 0.365, { kind: 'knobIvoryLg', label: 'IGN', r: 0.02 });

  P.frame(R0, 0.006, R1, 0.319, { title: 'CABIN  ·  CALLS' });
  row([0.614, 0.681, 0.748], 0.235, (u, v, i) => P.paddle(u, v, { lean: i === 2 ? -0.32 : 0.32 }));
  row([0.614, 0.681, 0.748], 0.15, (u, v, i) => P.button(u, v, { size: 0.024, sub: true, lit: i === 0 ? 'white' : null }));
  P.guard(0.604, 0.05, {}).guard(0.66, 0.05, {});
  row([0.715, 0.762], 0.05, (u, v) => P.toggle(u, v, { lean: 0.4 }));
  return P;
}

// ---------------------------------------------------------------------------
// Pedestal artwork (reader looks down with forward at the top)
// ---------------------------------------------------------------------------

function drawRadio(title, accent) {
  const t = radioDisplayTexture(title, accent);
  return (ctx, x, y, w, h) => ctx.drawImage(t.image, x, y, w, h);
}

function buildPedestalPanel() {
  const W = 0.52;
  const H = 1.12;
  const P = new Panel(W, H, { ppm: 1100, bg: '#2d2824' });
  const c = W / 2;
  const acp = (u0, v0, title) => {
    P.frame(u0, v0, u0 + 0.16, v0 + 0.2, { title });
    for (let r = 0; r < 2; r++) {
      for (let k = 0; k < 5; k++) P.knob(u0 + 0.022 + k * 0.029, v0 + 0.145 - r * 0.045, { kind: 'knobIvory', ring: false });
    }
    for (let k = 0; k < 6; k++) P.button(u0 + 0.02 + k * 0.024, v0 + 0.05, { size: 0.015 });
    P.label(u0 + 0.08, v0 + 0.022, 'VHF1  VHF2  HF  INT  CAB  PA', 0.005);
  };
  const rtp = (u0, title, accent) => {
    P.frame(u0, 0.8, u0 + 0.16, 1.03);
    P.screen(u0 + 0.014, 0.93, u0 + 0.146, 1.015, drawRadio(title, accent));
    P.keys(u0 + 0.02, 0.83, 8, 5, { pitch: 0.0171 });
  };

  // row A: radio tuning panels either side of the thrust levers
  rtp(0.004, 'COM 1', '#3fd0ff');
  rtp(W - 0.164, 'COM 2', '#3fd0ff');
  P.frame(0.168, 0.8, W - 0.168, 1.116);
  P.fill(c - 0.062, 0.83, c - 0.028, 1.07, '#0a0a0b').fill(c + 0.028, 0.83, c + 0.062, 1.07, '#0a0a0b');
  P.label(c, 0.815, 'THRUST', 0.0065);
  P.frame(0.004, 1.034, 0.164, 1.116).frame(W - 0.164, 1.034, W - 0.004, 1.116);

  // row B: speedbrake · engine start / master · flaps
  P.frame(0.004, 0.56, 0.164, 0.796);
  P.fill(0.073, 0.585, 0.097, 0.775, '#0a0a0b');
  P.label(0.032, 0.78, 'SPEED', 0.0062).label(0.032, 0.768, 'BRAKE', 0.0062);
  ['RET', '1/4', '1/2', '3/4', 'FULL'].forEach((t, i) => P.label(0.128, 0.765 - i * 0.042, t, 0.0062));
  P.frame(0.168, 0.56, W - 0.168, 0.796, { title: 'ENGINE' });
  P.knob(c - 0.045, 0.725, { kind: 'knobBlackLg', label: 'START 1', r: 0.021 });
  P.knob(c + 0.045, 0.725, { kind: 'knobBlackLg', label: 'START 2', r: 0.021 });
  P.label(c - 0.045, 0.66, 'L', 0.011, { color: '#ffffff' }).label(c + 0.045, 0.66, 'R', 0.011, { color: '#ffffff' });
  P.guard(c - 0.045, 0.615, {}).guard(c + 0.045, 0.615, {});
  P.button(c, 0.6, { size: 0.016, lit: 'amber' }).button(c, 0.578, { size: 0.016, lit: 'amber' });
  P.frame(W - 0.164, 0.56, W - 0.004, 0.796);
  P.fill(W - 0.097, 0.585, W - 0.073, 0.775, '#0a0a0b');
  P.label(W - 0.03, 0.78, 'FLAPS', 0.0062).label(W - 0.03, 0.768, 'SLATS', 0.0062);
  ['0', '1', '2', '3', 'FULL'].forEach((t, i) => P.label(W - 0.128, 0.765 - i * 0.042, t, 0.0068));

  // row C: audio panels and trim
  acp(0.004, 0.356, 'AUDIO 1');
  acp(W - 0.164, 0.356, 'AUDIO 2');
  P.frame(0.168, 0.356, W - 0.168, 0.556, { title: 'TRIM' });
  P.label(c - 0.045, 0.515, 'AIL', 0.0058).label(c + 0.045, 0.515, 'STAB', 0.0058);
  P.fill(c - 0.062, 0.455, c - 0.028, 0.5, '#0a0a0b').fill(c + 0.028, 0.455, c + 0.062, 0.5, '#0a0a0b');
  P.knob(c, 0.41, { kind: 'knobBlackLg', label: '', r: 0.022 });
  P.label(c, 0.376, 'RUD TRIM', 0.0058);
  P.button(c - 0.06, 0.4, { size: 0.016, label: 'RESET' }).button(c + 0.06, 0.4, { size: 0.016, lit: 'white' });

  // row D: reversionary panel · third radio · observer audio
  P.frame(0.004, 0.14, 0.164, 0.352, { title: 'RSP' });
  P.knob(0.048, 0.25, { kind: 'knobIvoryLg', label: 'ATT/HDG', r: 0.023 });
  P.knob(0.12, 0.25, { kind: 'knobIvoryLg', label: 'AIR DATA', r: 0.023 });
  P.button(0.084, 0.185, { size: 0.02, sub: true });
  P.frame(0.168, 0.14, W - 0.168, 0.352);
  P.screen(0.182, 0.2, W - 0.182, 0.338, drawRadio('COM 3 · DATALINK', '#6aa8ff'));
  P.keys(0.19, 0.164, 9, 1, { pitch: 0.0175 });
  acp(W - 0.164, 0.146, 'AUDIO 3');

  // row E: parking brake / cockpit door · transponder · ram air turbine
  P.frame(0.004, 0.004, 0.164, 0.136);
  P.label(0.05, 0.118, 'PARKING BRAKE', 0.0058);
  P.line([[0.03, 0.06], [0.04, 0.085], [0.07, 0.1]], { width: 0.002 });
  P.label(0.028, 0.045, 'OFF', 0.0055).label(0.085, 0.1, 'ON', 0.0055);
  P.knob(0.13, 0.05, { kind: 'knobIvoryLg', label: 'CKPT DOOR', r: 0.02 });
  P.frame(0.168, 0.004, W - 0.168, 0.136, { title: 'ATC / TCAS' });
  P.knob(c - 0.05, 0.06, { kind: 'knobBlack', r: 0.015 }).knob(c, 0.06, { kind: 'knobBlackLg', r: 0.02 }).knob(c + 0.05, 0.06, { kind: 'knobBlack', r: 0.015 });
  P.frame(W - 0.164, 0.004, W - 0.004, 0.142);
  P.label(W - 0.084, 0.122, 'RAM AIR TURBINE', 0.0055);
  P.guard(W - 0.115, 0.075, {});
  P.button(W - 0.05, 0.078, { size: 0.022, lit: 'amber', label: 'FAULT' });
  P.button(W - 0.115, 0.03, { size: 0.018, label: '' });
  return P;
}

// ---------------------------------------------------------------------------
// Glareshield control heads (reader faces forward)
// ---------------------------------------------------------------------------

function buildFcpPanel() {
  const P = new Panel(0.46, 0.09, { ppm: 1500, bg: '#1b1a19' });
  const wins = [
    [0.07, 'SPD', '250'],
    [0.17, 'HDG', '270'],
    [0.29, 'ALT', '12000'],
    [0.39, 'V/S', '+1500'],
  ];
  for (const [u, label, val] of wins) {
    P.screen(u - 0.034, 0.056, u + 0.034, 0.08, (ctx, x, y, w, h) => {
      ctx.fillStyle = '#070809';
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = '#ffb347';
      ctx.font = `bold ${Math.round(h * 0.8)}px monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(val, x + w / 2, y + h * 0.8);
    });
    P.label(u - 0.042, 0.048, label, 0.006, { align: 'left' });
    P.knob(u, 0.024, { kind: 'knobIvory', ring: false });
  }
  for (const [u, t] of [
    [0.12, 'AP 1'],
    [0.23, 'A/THR'],
    [0.34, 'AP 2'],
  ]) {
    P.button(u, 0.03, { size: 0.016, lit: 'green' });
    P.label(u, 0.011, t, 0.005);
  }
  P.button(0.23, 0.07, { size: 0.014 }).button(0.016, 0.03, { size: 0.014 }).button(0.444, 0.03, { size: 0.014 });
  return P;
}

function buildEfisPanel(mirror) {
  const P = new Panel(0.25, 0.09, { ppm: 1500, bg: '#1b1a19' });
  const m = (u) => (mirror ? 0.25 - u : u);
  P.knob(m(0.045), 0.05, { kind: 'knobIvoryLg', ring: true, r: 0.02 });
  P.knob(m(0.105), 0.03, { kind: 'knobIvory', ring: false });
  P.screen(Math.min(m(0.085), m(0.135)), 0.062, Math.max(m(0.085), m(0.135)), 0.082, (ctx, x, y, w, h) => {
    ctx.fillStyle = '#070809';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#ffb347';
    ctx.font = `bold ${Math.round(h * 0.8)}px monospace`;
    ctx.textAlign = 'center';
    ctx.fillText('1013', x + w / 2, y + h * 0.8);
  });
  for (let k = 0; k < 4; k++) P.button(m(0.155 + k * 0.024), 0.062, { size: 0.015 });
  for (let k = 0; k < 4; k++) P.button(m(0.155 + k * 0.024), 0.03, { size: 0.015, lit: k === 1 ? 'green' : null });
  P.label(m(0.045), 0.012, 'BARO', 0.0052).label(m(0.19), 0.012, 'WX · TERR · TFC', 0.0048);
  return P;
}

function buildWarnPanel(mirror) {
  const P = new Panel(0.2, 0.062, { ppm: 1500, bg: '#1b1a19' });
  const m = (u) => (mirror ? 0.2 - u : u);
  P.button(m(0.166), 0.04, { size: 0.026, lit: 'red' });
  P.button(m(0.166), 0.013, { size: 0.02, lit: 'amber' });
  P.label(m(0.134), 0.045, 'MASTER', 0.0048).label(m(0.134), 0.037, 'WARN', 0.0048);
  for (let k = 0; k < 4; k++) P.button(m(0.024 + k * 0.026), 0.034, { size: 0.016, sub: k % 2 === 0 });
  P.label(m(0.062), 0.012, 'CHRONO · PRIORITY', 0.0045);
  return P;
}

// multifunction keyboards either side of the lower display
function buildKeyboardPanel() {
  const P = new Panel(0.146, 0.27, { ppm: 1300, bg: '#2f2a26' });
  P.frame(0.002, 0.002, 0.144, 0.268);
  P.keys(0.024, 0.243, 4, 1, { pitch: 0.0327 });
  P.keys(0.024, 0.215, 4, 1, { pitch: 0.0327 });
  P.keys(0.041, 0.142, 3, 4, { pitch: 0.021 });
  P.keys(0.0185, 0.062, 7, 4, { pitch: 0.0182 });
  // trackball
  const { ctx } = P;
  ctx.fillStyle = '#0b0b0c';
  ctx.beginPath();
  ctx.ellipse(P.X(0.073), P.Y(0.027), 0.03 * P.ppm, 0.016 * P.ppm, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(233,229,220,0.6)';
  ctx.lineWidth = 2;
  ctx.stroke();
  return P;
}

function buildCentrePanel() {
  // between the inner displays: standby instrument, gear lever, autobrake
  const P = new Panel(0.14, 0.235, { ppm: 1400, bg: '#2f2924' });
  P.frame(0.002, 0.002, 0.138, 0.233);
  P.screen(0.026, 0.128, 0.114, 0.226, (ctx, x, y, w, h) => ctx.drawImage(standbyTexture().image, x, y, w, h));
  P.fill(0.058, 0.03, 0.082, 0.112, '#0a0a0b');
  P.label(0.03, 0.1, 'UP', 0.007).label(0.03, 0.04, 'DN', 0.007);
  for (let k = 0; k < 3; k++) P.button(0.112, 0.1 - k * 0.028, { size: 0.016, lit: 'green' });
  P.label(0.07, 0.014, 'LDG GEAR', 0.006);
  return P;
}

function buildWingPanel(mirror) {
  // outboard of the displays: display controls column
  const P = new Panel(0.07, 0.2, { ppm: 1400, bg: '#2f2924' });
  P.frame(0.002, 0.002, 0.068, 0.198);
  for (let k = 0; k < 4; k++) P.knob(0.035, 0.168 - k * 0.046, { kind: k % 2 ? 'knobBlack' : 'knobIvory', ring: false });
  void mirror;
  return P;
}

// ---------------------------------------------------------------------------
// Assembly
// ---------------------------------------------------------------------------

export function buildFlightDeck() {
  const g = new THREE.Group();
  g.name = 'flight-deck';
  const T = createSurfaceTextures();
  const M = createDeckMaterials(T);
  const defs = createPartDefs();
  const batch = new PartBatch();
  const anchors = {};
  // parts the aircraft moves with the control commands
  const levers = {};
  const sideZ = fuselageSideZAt;
  const { seatX, seatZ, bulkheadX } = DECK;

  // ---- floor --------------------------------------------------------------
  {
    const pos = [];
    const uv = [];
    const idx = [];
    let i = 0;
    for (let x = bulkheadX; x <= 18.5; x += 0.1) {
      const hw = Math.max(0.05, sideZ(x, F + 0.02) - 0.03);
      pos.push(x, F, -hw, x, F, hw);
      uv.push((x - bulkheadX) / 2.6, 0, (x - bulkheadX) / 2.6, 1);
      if (i > 0) {
        const a = (i - 1) * 2;
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
      i += 1;
    }
    const fg = new THREE.BufferGeometry();
    fg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    fg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    fg.setIndex(idx);
    fg.computeVertexNormals();
    g.add(mesh(fg, M.floor, 'deck-floor'));
  }

  // ---- seats and rudder pedals --------------------------------------------
  for (const s of [-1, 1]) {
    buildPilotSeat(g, M, seatX, s * seatZ);
    // shrouded pedal unit with two pedals
    rbox(g, M.brown, [0.3, 0.36, 0.3], [18.02, F + 0.2, s * seatZ], { r: 0.06, rz: -0.12 });
    const adj = mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.02, 16), M.white);
    adj.rotation.z = Math.PI / 2 - 0.12;
    adj.position.set(17.865, F + 0.33, s * seatZ);
    g.add(adj);
    for (const dz of [-0.2, 0.2]) {
      rbox(g, M.rubber, [0.03, 0.2, 0.1], [17.92, F + 0.16, s * seatZ + dz], { rz: -0.4, r: 0.012 });
      rod(g, M.satin, V(17.93, F + 0.2, s * seatZ + dz), V(18.1, F + 0.34, s * seatZ + dz), 0.012);
    }
  }
  anchors.pilot = V(seatX - 0.3, F + 1.42, -seatZ);

  // ---- side consoles ------------------------------------------------------
  const consoleTop = F + 0.62;
  for (const s of [-1, 1]) {
    const x0 = 16.3;
    const x1 = 17.98;
    const zi = 0.87;
    const outer = (x) => Math.max(zi + 0.12, Math.min(sideZ(x, consoleTop) - 0.06, 1.62));
    const outline = (inset) => {
      const shape = new THREE.Shape();
      shape.moveTo(x0 + inset, s * (zi + inset));
      shape.lineTo(x1 - inset, s * (zi + inset));
      for (let k = 0; k <= 16; k++) {
        const x = lerp(x1 - inset, x0 + inset, k / 16);
        shape.lineTo(x, s * (outer(x) - inset));
      }
      shape.closePath();
      return shape;
    };
    const body = new THREE.ExtrudeGeometry(outline(0), { depth: consoleTop - F - 0.012, bevelEnabled: false });
    body.rotateX(Math.PI / 2);
    body.translate(0, consoleTop - 0.012, 0);
    g.add(mesh(body, M.beige, 'side-console'));
    // dark rim and taupe top inlay
    const rim = new THREE.ExtrudeGeometry(outline(-0.012), { depth: 0.03, bevelEnabled: false });
    rim.rotateX(Math.PI / 2);
    rim.translate(0, consoleTop + 0.012, 0);
    g.add(mesh(rim, M.brown));
    const top = new THREE.ExtrudeGeometry(outline(0.03), { depth: 0.006, bevelEnabled: false });
    top.rotateX(Math.PI / 2);
    top.translate(0, consoleTop + 0.016, 0);
    g.add(mesh(top, M.taupe));
    const ty = consoleTop + 0.016;
    // stowage doors on the face beside the seat
    for (const [cx, w] of [
      [16.62, 0.42],
      [17.14, 0.46],
    ]) {
      box(g, M.brownDark, [w, 0.005, 0.004], [cx, F + 0.5, s * (zi - 0.002)]);
      box(g, M.brownDark, [w, 0.005, 0.004], [cx, F + 0.12, s * (zi - 0.002)]);
      box(g, M.brownDark, [0.005, 0.38, 0.004], [cx - w / 2, F + 0.31, s * (zi - 0.002)]);
      box(g, M.brownDark, [0.005, 0.38, 0.004], [cx + w / 2, F + 0.31, s * (zi - 0.002)]);
      rbox(g, M.satin, [0.06, 0.018, 0.008], [cx, F + 0.44, s * (zi - 0.004)], { r: 0.004 });
    }

    // side-stick on a ribbed boot
    const sx = 17.64;
    const sz = s * 1.1;
    for (let k = 0; k < 4; k++) {
      const w = 0.2 - k * 0.035;
      rbox(g, M.rubber, [w, 0.012, w], [sx, ty + 0.006 + k * 0.011, sz], { r: 0.005 });
    }
    const stick = new THREE.Group();
    stick.name = 'side-stick';
    stick.position.set(sx, ty + 0.04, sz);
    g.add(stick);
    rod(stick, M.black, V(0, 0, 0), V(0.015, 0.07, -s * 0.008), 0.024, 0.02);
    const grip = mesh(new THREE.CapsuleGeometry(0.028, 0.1, 5, 14), M.rubber, 'side-stick-grip');
    grip.position.set(0.03, 0.145, -s * 0.014);
    grip.rotation.set(-s * 0.12, 0, -0.25);
    stick.add(grip);
    rbox(stick, M.rubber, [0.05, 0.04, 0.05], [0.045, 0.21, -s * 0.02], { rz: -0.25, r: 0.015 });
    rbox(stick, M.red, [0.016, 0.01, 0.016], [0.068, 0.228, -s * 0.03], { r: 0.004 });
    if (s < 0) {
      anchors.sidestick = V(sx, ty + 0.3, sz);
      levers.stick = stick;
    }
    // nose-wheel steering tiller outboard of the stick
    const tl = mesh(new THREE.TorusGeometry(0.045, 0.011, 8, 24, Math.PI * 1.5), M.rubber);
    tl.rotation.x = Math.PI / 2;
    tl.position.set(17.4, ty + 0.05, s * 1.3);
    g.add(tl);
    rod(g, M.black, V(17.4, ty, s * 1.3), V(17.4, ty + 0.05, s * 1.3), 0.016);
    // cup holder ahead of the stick
    const cup = mesh(new THREE.TorusGeometry(0.042, 0.007, 8, 28), M.satin);
    cup.rotation.x = Math.PI / 2;
    cup.position.set(17.9, ty + 0.004, s * 0.97);
    g.add(cup);
    const cupIn = mesh(new THREE.CircleGeometry(0.04, 28), M.brownDark);
    cupIn.rotation.x = -Math.PI / 2;
    cupIn.position.set(17.9, ty + 0.002, s * 0.97);
    g.add(cupIn);

    // electronic flight bag on an arm above the console, turned to the pilot
    const efbPos = V(17.9, ty + 0.21, s * Math.min(outer(17.9) - 0.04, 1.2));
    const look = V(17.27, F + 1.22, s * 0.5);
    const frame = mesh(new RoundedBoxGeometry(0.33, 0.235, 0.02, 2, 0.01), M.black, 'efb');
    frame.position.copy(efbPos);
    frame.lookAt(look);
    g.add(frame);
    const nrm = look.clone().sub(efbPos).normalize();
    const scr = mesh(new THREE.PlaneGeometry(0.295, 0.2), new THREE.MeshBasicMaterial({ map: efbTexture(), toneMapped: false }));
    scr.position.copy(efbPos).addScaledVector(nrm, 0.011);
    scr.lookAt(look);
    g.add(scr);
    const hub = efbPos.clone().addScaledVector(nrm, -0.03);
    rod(g, M.black, hub, V(17.78, ty + 0.4, s * (sideZ(17.78, ty + 0.4) - 0.07)), 0.011);
    rod(g, M.black, hub, V(18.04, ty + 0.38, s * (sideZ(18.04, ty + 0.38) - 0.07)), 0.011);
    rod(g, M.black, hub, efbPos.clone().addScaledVector(nrm, -0.008), 0.03, 0.03, 16);

    // oxygen-mask box, headset on its hook and hand microphone behind the stick
    rbox(g, M.black, [0.26, 0.1, 0.2], [16.92, ty + 0.05, s * 1.25], { r: 0.02 });
    rbox(g, M.rubber, [0.12, 0.05, 0.1], [16.92, ty + 0.11, s * 1.25], { r: 0.02 });
    const band = mesh(new THREE.TorusGeometry(0.085, 0.009, 8, 24, Math.PI), M.black);
    band.position.set(17.22, ty + 0.03, s * 1.28);
    band.rotation.set(0, Math.PI / 2, 0);
    g.add(band);
    for (const dx of [-0.085, 0.085]) rbox(g, M.rubber, [0.04, 0.07, 0.06], [17.22 + dx, ty + 0.035, s * 1.28], { r: 0.018 });
    for (let k = 0; k < 7; k++) {
      const coil = mesh(new THREE.TorusGeometry(0.014, 0.004, 6, 12), M.black);
      coil.position.set(16.62 + k * 0.014, ty + 0.014, s * 1.12);
      coil.rotation.y = Math.PI / 2;
      g.add(coil);
    }
    rbox(g, M.black, [0.07, 0.03, 0.045], [16.56, ty + 0.016, s * 1.12], { r: 0.01 });
  }

  // ---- main instrument panel ---------------------------------------------
  const tilt = 0.26;
  const pc = V(17.976, 4.1885, 0);
  const pu = UZ.clone();
  const pv = V(Math.sin(tilt), Math.cos(tilt), 0);
  const pn = new THREE.Vector3().crossVectors(pu, pv);
  const onPanel = (u, v, out = 0) => pc.clone().addScaledVector(pu, u).addScaledVector(pv, v).addScaledVector(pn, out);
  {
    const shape = new THREE.Shape();
    const pts = [
      [-1.02, -0.25],
      [1.02, -0.25],
      [1.0, 0.0],
      [0.87, 0.2],
      [0.8, 0.25],
      [-0.8, 0.25],
      [-0.87, 0.2],
      [-1.0, 0.0],
    ];
    pts.forEach(([u, v], i) => (i ? shape.lineTo(u, v) : shape.moveTo(u, v)));
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.07, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 });
    const body = mesh(geo, M.brown, 'main-instrument-panel');
    body.matrixAutoUpdate = false;
    body.matrix.makeBasis(pu, pv, pn).setPosition(pc.clone().addScaledVector(pn, -0.078));
    g.add(body);
  }
  const DU_W = 0.332;
  const DU_H = 0.2075;
  const duRow = 0.09;
  const screens = [];
  const addDisplay = (tex, center, u, v, w = DU_W, h = DU_H, name = 'display') => {
    const n = new THREE.Vector3().crossVectors(u, v).normalize();
    plane(g, M.black, w + 0.016, h + 0.016, center, u, v, 0.002);
    const scr = plane(g, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), w, h, center, u, v, 0.004);
    scr.name = name;
    plane(g, M.glass, w, h, center, u, v, 0.006);
    screens.push(scr);
    void n;
    return scr;
  };
  addDisplay(outerDisplayTexture(false), onPanel(-0.6025, duRow), pu, pv, DU_W, DU_H, 'display-captain-pfd');
  addDisplay(engineDisplayTexture(), onPanel(-0.2485, duRow), pu, pv, DU_W, DU_H, 'display-engine');
  addDisplay(navDisplayTexture(), onPanel(0.2485, duRow), pu, pv, DU_W, DU_H, 'display-nav');
  addDisplay(outerDisplayTexture(true), onPanel(0.6025, duRow), pu, pv, DU_W, DU_H, 'display-fo-pfd');
  anchors.panel = onPanel(-0.6025, duRow + DU_H / 2 + 0.03, 0.02);

  buildCentrePanel().mount(g, batch, onPanel(0, duRow - 0.005), pu, pv, { lit: 0.6 });
  // landing-gear lever with its wheel-shaped knob
  {
    // travels 6 cm along its slot: down = gear down
    const lever = new THREE.Group();
    lever.name = 'gear-lever';
    g.add(lever);
    rod(lever, M.satin, onPanel(0, 0.008, 0.002), onPanel(0, 0.012, 0.06), 0.006);
    const gearKnob = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.014, 20), M.rubber);
    gearKnob.position.copy(onPanel(0, 0.013, 0.066));
    gearKnob.rotation.x = Math.PI / 2;
    lever.add(gearKnob);
    levers.gear = lever;
    levers.gearTravel = pv.clone().multiplyScalar(0.06);
  }
  for (const s of [-1, 1]) {
    buildWingPanel(s > 0).mount(g, batch, onPanel(s * 0.825, 0.07), pu, pv, { lit: 0.4 });
    // round air outlet
    const vc = onPanel(s * 0.93, -0.1, 0.004);
    const ring = mesh(new THREE.TorusGeometry(0.043, 0.008, 10, 28), M.beige);
    ring.matrixAutoUpdate = false;
    ring.matrix.makeBasis(pu, pv, pn).setPosition(vc);
    g.add(ring);
    plane(g, M.black, 0.08, 0.08, vc, pu, pv, -0.001);
    plane(g, M.beige, 0.085, 0.008, vc, pu, pv, 0.003);
    plane(g, M.beige, 0.008, 0.085, vc, pu, pv, 0.003);
    // knee panel: stowed table and keyboard tray under each pilot's displays
    const kc = onPanel(s * 0.43, -0.125, 0.02);
    rbox(g, M.brownDark, [0.05, 0.05, 0.66], kc.toArray(), { rz: -tilt, r: 0.012 });
    const kc2 = onPanel(s * 0.43, -0.19, 0.035);
    rbox(g, M.black, [0.07, 0.03, 0.6], kc2.toArray(), { rz: -tilt, r: 0.01 });
    for (const du of [-0.12, 0.12]) rbox(g, M.satin, [0.02, 0.014, 0.07], onPanel(s * 0.43 + du, -0.19, 0.075).toArray(), { rz: -tilt, r: 0.005 });
  }

  // ---- glareshield --------------------------------------------------------
  // One lofted hood: a raised centre carrying the flight-control and display
  // control panels, shoulders that fall away and sweep forward to the side
  // walls, and a matt deck running forward to the base of the windshields.
  const lipX = 17.9;
  const lipTop = 4.535;
  const sm = (t) => {
    const k = Math.min(1, Math.max(0, t));
    return k * k * (3 - 2 * k);
  };
  const gsTop = (z) => lipTop - 0.07 * sm((Math.abs(z) - 0.55) / 0.5);
  const gsLip = (z) => lipX + 0.05 * sm((Math.abs(z) - 0.5) / 0.55);
  const gsFace = (z) => 0.1 - 0.035 * sm((Math.abs(z) - 0.53) / 0.12);
  const xAtHalfWidth = (z, y) => {
    let lo = 16.5;
    let hi = 19.4;
    for (let k = 0; k < 28; k++) {
      const mid = (lo + hi) / 2;
      if (sideZ(mid, y) > Math.abs(z)) lo = mid;
      else hi = mid;
    }
    return lo;
  };
  {
    let zMax = 0.8;
    while (zMax < 1.4 && sideZ(gsLip(zMax), gsTop(zMax) - 0.03) - 0.015 > zMax) zMax += 0.005;
    const nz = 56;
    const nt = 9;
    const pos = [];
    const idx = [];
    const cols = nt + 4;
    for (let i = 0; i <= nz; i++) {
      const z = lerp(-zMax, zMax, i / nz);
      const top = gsTop(z);
      const lip = gsLip(z);
      const face = gsFace(z);
      const yEnd = 4.4;
      const xEnd = Math.max(lip + 0.03, xAtHalfWidth(z, yEnd) - 0.012);
      pos.push(lip + 0.2, top - face + 0.012, z);
      pos.push(lip + 0.012, top - face, z);
      pos.push(lip, top - 0.014, z);
      pos.push(lip + 0.014, top, z);
      for (let k = 1; k <= nt; k++) {
        const t = k / nt;
        pos.push(lerp(lip + 0.014, xEnd, t), lerp(top, yEnd, Math.pow(t, 1.25)), z);
      }
      if (i > 0) {
        const a = (i - 1) * cols;
        const b = i * cols;
        for (let k = 0; k < cols - 1; k++) idx.push(a + k, a + k + 1, b + k, a + k + 1, b + k + 1, b + k);
      }
    }
    const cg = new THREE.BufferGeometry();
    cg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    cg.setIndex(idx);
    cg.computeVertexNormals();
    const coamingMat = M.coaming.clone();
    coamingMat.side = THREE.DoubleSide;
    g.add(mesh(cg, coamingMat, 'glareshield'));
  }
  // reader frame on the hood's aft face at spanwise station z
  const faceFrame = (z, height) => {
    const e = 0.01;
    const p = (q) => V(gsLip(q), gsTop(q), q);
    const u = p(z + e).sub(p(z - e)).normalize();
    const v = new THREE.Vector3().crossVectors(V(-1, 0, 0), u).normalize();
    const c = V(gsLip(z) + 0.004, gsTop(z) - 0.016 - height / 2, z);
    return { c, u, v };
  };
  {
    const f = faceFrame(0, 0.09);
    buildFcpPanel().mount(g, batch, f.c, f.u, f.v, { lit: 0.7 });
  }
  for (const s of [-1, 1]) {
    const e = faceFrame(s * 0.4, 0.09);
    buildEfisPanel(s < 0).mount(g, batch, e.c, e.u, e.v, { lit: 0.7 });
    const w = faceFrame(s * 0.7, 0.062);
    buildWarnPanel(s < 0).mount(g, batch, w.c, w.u, w.v, { lit: 0.9 });
  }
  anchors.glareshield = V(lipX - 0.04, lipTop + 0.02, 0);

  // ---- lower centre display between the two keyboards ---------------------
  const slope = (35 * Math.PI) / 180;
  const lv = V(Math.cos(slope), Math.sin(slope), 0);
  const ln = new THREE.Vector3().crossVectors(UZ, lv);
  const lc = V(17.83, 4.073, 0);
  rbox(g, M.brown, [0.275, 0.06, 0.68], lc.clone().addScaledVector(ln, -0.032).toArray(), { rz: slope, r: 0.02 });
  addDisplay(lowerDisplayTexture(), lc, UZ, lv, DU_W, DU_H, 'display-lower-centre');
  for (const s of [-1, 1]) {
    buildKeyboardPanel().mount(g, batch, lc.clone().addScaledVector(UZ, s * 0.253), UZ, lv, { lit: 0.5 });
  }
  // tunnel under the display, down to the floor
  rbox(g, M.brown, [0.3, 0.54, 0.66], [17.87, F + 0.27, 0], { r: 0.03 });

  // ---- centre pedestal ----------------------------------------------------
  {
    const x0 = 16.59;
    const x1 = 17.71;
    const top = F + 0.56;
    const W = 0.52;
    const cx = (x0 + x1) / 2;
    rbox(g, M.beige, [x1 - x0 + 0.02, top - F, W + 0.03], [cx, (top + F) / 2 - 0.004, 0], { r: 0.03 });
    rbox(g, M.brown, [x1 - x0, 0.03, W + 0.01], [cx, top - 0.012, 0], { r: 0.012 });
    buildPedestalPanel().mount(g, batch, V(cx, top + 0.004, 0), UZ, V(1, 0, 0), { lit: 0.42 });
    const at = (u, v, h = 0) => V(x0 + v, top + 0.004 + h, u - W / 2);

    // thrust levers: two arms rising from the slots, white roller grips
    const leverGeo = new THREE.CylinderGeometry(0.034, 0.034, 0.078, 22);
    leverGeo.rotateX(Math.PI / 2);
    for (const du of [-0.045, 0.045]) {
      const foot = at(W / 2 + du, 0.93);
      const head = foot.clone().add(V(-0.05, 0.17, 0));
      rod(g, M.black, foot, head, 0.013);
      const grip = mesh(leverGeo, M.white, 'thrust-lever');
      grip.position.copy(head);
      g.add(grip);
      rbox(g, M.black, [0.03, 0.035, 0.02], [head.x + 0.03, head.y - 0.04, head.z], { r: 0.006 });
    }
    // cursor-control palm rests at the forward corners
    for (const u of [0.084, W - 0.084]) {
      const ccd = mesh(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.rubber);
      ccd.scale.set(0.05, 0.04, 0.06);
      ccd.position.copy(at(u, 1.075));
      g.add(ccd);
    }
    // speedbrake lever (captain's side) and flap lever (first officer's side)
    // both levers slide aft along their slots, one legend step per detent
    const sbLever = new THREE.Group();
    sbLever.name = 'speedbrake-lever';
    g.add(sbLever);
    const sb = at(0.085, 0.765);
    rod(sbLever, M.black, sb, sb.clone().add(V(-0.012, 0.075, 0)), 0.008);
    rbox(sbLever, M.white, [0.045, 0.05, 0.062], [sb.x - 0.014, sb.y + 0.095, sb.z], { r: 0.016 });
    const flapLever = new THREE.Group();
    flapLever.name = 'flap-lever';
    g.add(flapLever);
    const fl = at(W - 0.085, 0.765);
    rod(flapLever, M.black, fl, fl.clone().add(V(-0.012, 0.075, 0)), 0.008);
    const flapKnob = mesh(new THREE.SphereGeometry(0.036, 18, 12), M.white);
    flapKnob.scale.set(1, 0.85, 1.25);
    flapKnob.position.set(fl.x - 0.014, fl.y + 0.098, fl.z);
    flapLever.add(flapKnob);
    levers.speedbrake = sbLever;
    levers.flap = flapLever;
    levers.detentPitch = 0.042;
    // trim rockers and the parking-brake handle
    for (const du of [-0.045, 0.045]) rbox(g, M.black, [0.036, 0.018, 0.028], at(W / 2 + du, 0.4775, 0.008).toArray(), { r: 0.006 });
    const pb = at(0.05, 0.072);
    rod(g, M.black, pb, pb.clone().add(V(0.01, 0.03, 0)), 0.01);
    rbox(g, M.white, [0.09, 0.022, 0.028], [pb.x + 0.012, pb.y + 0.04, pb.z], { ry: 0.5, r: 0.01, name: 'parking-brake' });
    anchors.pedestal = at(W / 2, 0.86, 0.26);
  }

  // ---- overhead panel, dropped ceiling and grab handles -------------------
  // (their own group, so the plan view can lift the roof off the flight deck)
  const roof = new THREE.Group();
  roof.name = 'flight-deck-roof';
  g.add(roof);
  const roofBatch = new PartBatch();
  {
    const g = roof;
    const batch = roofBatch;
    const fwd = V(17.84, 5.0, 0);
    const aft = V(16.74, 5.44, 0);
    const ov = aft.clone().sub(fwd).normalize();
    const on = new THREE.Vector3().crossVectors(UZ, ov);
    const oc = fwd.clone().add(aft).multiplyScalar(0.5);
    const len = fwd.distanceTo(aft);
    const ang = Math.atan2(aft.y - fwd.y, aft.x - fwd.x);
    const slab = rbox(g, M.brownDark, [len + 0.05, 0.07, 0.86], oc.clone().addScaledVector(on, -0.04).toArray(), { rz: ang, r: 0.02, name: 'overhead-panel' });
    void slab;
    buildOverheadPanel().mount(g, batch, oc, UZ, ov, { lit: 0.42 });
    anchors.overhead = oc.clone().addScaledVector(on, 0.12).addScaledVector(ov, -0.2);
    const yAt = (x) => lerp(fwd.y, aft.y, (fwd.x - x) / (fwd.x - aft.x));
    // ceiling panels either side of the overhead and behind it
    for (const s of [-1, 1]) {
      const pos = [];
      const idx = [];
      let i = 0;
      for (let x = 17.55; x >= bulkheadX - 0.001; x -= 0.1) {
        const y = x > aft.x ? yAt(x) - 0.02 : aft.y - 0.02;
        const zo = Math.max(0.5, sideZ(x, y - 0.1) - 0.07);
        const zi2 = x > aft.x ? 0.43 : 0;
        pos.push(x, y, s * zi2, x, y - 0.1, s * zo);
        if (i > 0) {
          const a = (i - 1) * 2;
          idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
        i += 1;
      }
      const cg = new THREE.BufferGeometry();
      cg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      cg.setIndex(idx);
      cg.computeVertexNormals();
      g.add(mesh(cg, M.ceiling, 'deck-ceiling'));
      // grab handle
      const a = V(17.5, yAt(17.5) - 0.06, s * 0.6);
      const b = V(17.02, yAt(17.02) - 0.08, s * 0.76);
      const off = V(0, -0.05, 0);
      rod(g, M.satin, a.clone().add(off), b.clone().add(off), 0.012);
      rod(g, M.satin, a, a.clone().add(off), 0.012);
      rod(g, M.satin, b, b.clone().add(off), 0.012);
    }
  }

  // ---- windshield centre post with the standby compass --------------------
  {
    const base = V(18.7, 4.4, 0);
    const top = V(18.04, 4.93, 0);
    rod(g, M.frame, base, top, 0.035, 0.03, 10);
    rbox(g, M.ceiling, [0.07, 0.12, 0.08], [18.02, 4.89, 0], { r: 0.02 });
    rbox(g, M.black, [0.06, 0.07, 0.085], [18.0, 4.81, 0], { r: 0.015, name: 'standby-compass' });
    const dial = mesh(new THREE.CircleGeometry(0.027, 24), new THREE.MeshBasicMaterial({ color: 0xe9ecef, toneMapped: false }));
    dial.position.set(17.968, 4.81, 0);
    dial.rotation.y = -Math.PI / 2;
    g.add(dial);
  }

  // ---- window frames: dark seals around the four panes ---------------------
  for (const s of [-1, 1]) {
    for (const pane of [COCKPIT_PANES.windshield, COCKPIT_PANES.side]) {
      const pts = pane.map(([x, f]) => V(...skinPoint(x, f, s, 0.07)));
      const curve = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.12);
      g.add(mesh(new THREE.TubeGeometry(curve, 140, 0.016, 6, true), M.frame, 'window-frame'));
    }
  }

  // ---- observer seat folded against the rear wall --------------------------
  rbox(g, M.leather, [0.09, 0.46, 0.44], [bulkheadX + 0.09, F + 0.75, 0.62], { r: 0.04 });
  rbox(g, M.leather, [0.11, 0.4, 0.4], [bulkheadX + 0.1, F + 1.25, 0.62], { r: 0.05 });

  // ---- cockpit lighting ------------------------------------------------------
  // The hangar and sky lights stay outside the fuselage, so the deck carries
  // its own soft fill: a dome light and the daylight that the windshields let
  // in. They are switched on by the aircraft only while the interior is shown.
  const dome = new THREE.PointLight(0xfff0dc, 0, 4.4, 1.5);
  dome.position.set(17.1, 5.0, 0);
  const daylight = new THREE.PointLight(0xeef3ff, 0, 3.4, 1.5);
  daylight.position.set(17.78, 4.8, 0);
  g.add(dome, daylight);
  g.userData.lights = [
    { light: dome, level: 2.3 },
    { light: daylight, level: 1.7 },
  ];

  batch.build(g, defs);
  roofBatch.build(roof, defs);
  g.userData.roof = roof;
  g.userData.levers = levers;
  anchors.deck = V(18.3, 4.72, 0);
  g.userData.anchors = anchors;
  g.userData.screens = screens;
  g.userData.materials = M;
  void fuselageAt;
  void canvasTex;
  return g;
}
