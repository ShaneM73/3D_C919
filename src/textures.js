import * as THREE from 'three';
import { PLANE_LENGTH, FLOOR_Y, fuselageAt, fuselageTopAt, girthFracAt } from './fuselage.js';

export { PLANE_LENGTH };

// ---------------------------------------------------------------------------
// Shared canvas helpers
// ---------------------------------------------------------------------------

export const FUS_W = 4096;
export const FUS_H = 1024;
export const FUS_HALF_R = 2.02;
const PX_PER_M = FUS_W / PLANE_LENGTH;
const FRAC_PER_M = 1 / (Math.PI * FUS_HALF_R);
const FRAC_PX = FUS_H * 0.5;

const FONT_LATIN = 'Bahnschrift, "DIN Alternate", "Segoe UI", "Helvetica Neue", Arial, sans-serif';
const FONT_UI = '"Segoe UI", "Helvetica Neue", Arial, sans-serif';
const FONT_CN = '"Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif';
const FONT_MONO = '"Cascadia Mono", "SFMono-Regular", Consolas, monospace';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function canvasTexture(canvas, { anisotropy = 8, srgb = true, flipY = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.flipY = flipY;
  tex.needsUpdate = true;
  return tex;
}

// Fuselage UV mapping: x runs tail -> nose; y runs around the section.
const CX = (x) => ((x + PLANE_LENGTH / 2) / PLANE_LENGTH) * FUS_W;
const CY = (side, frac) => (0.5 + side * frac * 0.5) * FUS_H;

function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

function traceRoundedPoly(ctx, points, r) {
  const n = points.length;
  const norm = (dx, dy) => {
    const l = Math.hypot(dx, dy) || 1;
    return [dx / l, dy / l];
  };
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const p = points[i];
    const prev = points[(i - 1 + n) % n];
    const next = points[(i + 1) % n];
    const v1 = norm(prev.x - p.x, prev.y - p.y);
    const v2 = norm(next.x - p.x, next.y - p.y);
    const r1 = Math.min(r, Math.hypot(prev.x - p.x, prev.y - p.y) * 0.45);
    const r2 = Math.min(r, Math.hypot(next.x - p.x, next.y - p.y) * 0.45);
    const a = { x: p.x + v1[0] * r1, y: p.y + v1[1] * r1 };
    const b = { x: p.x + v2[0] * r2, y: p.y + v2[1] * r2 };
    if (i === 0) ctx.moveTo(a.x, a.y);
    else ctx.lineTo(a.x, a.y);
    ctx.quadraticCurveTo(p.x, p.y, b.x, b.y);
  }
  ctx.closePath();
}

function fillBand(ctx, side, x0, x1, topFn, bottomFn, fill, samples = 72) {
  ctx.beginPath();
  for (let i = 0; i <= samples; i++) {
    const x = lerp(x0, x1, i / samples);
    const f = clamp(topFn(x));
    const X = CX(x);
    const Y = CY(side, f);
    if (i === 0) ctx.moveTo(X, Y);
    else ctx.lineTo(X, Y);
  }
  for (let i = samples; i >= 0; i--) {
    const x = lerp(x0, x1, i / samples);
    const f = clamp(bottomFn(x));
    ctx.lineTo(CX(x), CY(side, f));
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function hGradient(ctx, xStart, xEnd, stops) {
  const g = ctx.createLinearGradient(CX(xStart), 0, CX(xEnd), 0);
  stops.forEach(([offset, color]) => g.addColorStop(offset, color));
  return g;
}

function sideText(ctx, side, text, x, frac, sizeM, opts = {}) {
  const {
    fill = '#0b2d48',
    weight = 700,
    style = 'normal',
    family = FONT_LATIN,
    letterSpacing = 0,
    align = 'center',
    baseline = 'middle',
    alpha = 1,
    stroke = null,
    lineWidth = 0,
  } = opts;
  const X = CX(x);
  const Y = CY(side, frac);
  const px = sizeM * PX_PER_M;
  ctx.save();
  ctx.translate(X, Y);
  // The starboard half of the texture is flipped in both U and V relative to a
  // viewer standing on that side, so mirror both axes to keep lettering legible.
  if (side < 0) ctx.scale(-1, -1);
  ctx.globalAlpha *= alpha;
  ctx.font = `${style} ${weight} ${px}px ${family}`;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${letterSpacing * px}px`;
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth || Math.max(1, px * 0.035);
    ctx.lineJoin = 'round';
    ctx.strokeText(text, 0, 0);
  }
  ctx.fillStyle = fill;
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

function sidePx(ctx, pt, side, radius = 10) {
  return { x: CX(pt[0]), y: CY(side, pt[1]), r: radius };
}

// ---------------------------------------------------------------------------
// Fuselage livery artwork
// ---------------------------------------------------------------------------

function fillWhiteBase(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, FUS_H);
  g.addColorStop(0.0, '#d4dfe4');
  g.addColorStop(0.07, '#e8eef0');
  g.addColorStop(0.2, '#f6f9f9');
  g.addColorStop(0.5, '#fbfcfb');
  g.addColorStop(0.8, '#f6f9f9');
  g.addColorStop(0.93, '#e8eef0');
  g.addColorStop(1.0, '#d4dfe4');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, FUS_W, FUS_H);
}

function fillBrocadeBase(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, FUS_H);
  g.addColorStop(0.0, '#062b3c');
  g.addColorStop(0.07, '#0a4256');
  g.addColorStop(0.22, '#0d5267');
  g.addColorStop(0.5, '#071f35');
  g.addColorStop(0.78, '#0d5267');
  g.addColorStop(0.93, '#0a4256');
  g.addColorStop(1.0, '#062b3c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, FUS_W, FUS_H);
}

function drawComacLivery(ctx) {
  fillWhiteBase(ctx);

  const blueTop = (x) => 0.975 - 0.6 * Math.pow(clamp((13.4 - x) / 32.85), 1.34);
  const tealStart = 3.8;
  const tealTop = (x) =>
    0.975 - 0.77 * Math.pow(clamp((tealStart - x) / (tealStart + PLANE_LENGTH / 2)), 1.05);

  for (const s of [-1, 1]) {
    // Cool emerald sweep
    fillBand(
      ctx,
      s,
      -PLANE_LENGTH / 2,
      tealStart,
      tealTop,
      () => 1,
      hGradient(ctx, tealStart, -PLANE_LENGTH / 2, [
        [0.0, 'rgba(12,168,150,0)'],
        [0.1, 'rgba(11,171,151,0.92)'],
        [0.56, 'rgba(6,157,136,0.97)'],
        [1.0, 'rgba(5,118,108,0.98)'],
      ]),
      88
    );

    // Deep cobalt ribbon that thickens into the tail
    fillBand(
      ctx,
      s,
      -PLANE_LENGTH / 2,
      13.4,
      blueTop,
      () => 1.0,
      hGradient(ctx, 13.4, -PLANE_LENGTH / 2, [
        [0.0, 'rgba(16,175,200,0)'],
        [0.035, 'rgba(13,177,199,0.95)'],
        [0.42, 'rgba(8,132,178,0.98)'],
        [0.76, 'rgba(8,87,145,0.99)'],
        [1.0, 'rgba(7,61,115,1)'],
      ]),
      92
    );

    // Thin luminous pinstripe riding the ribbon edge
    fillBand(
      ctx,
      s,
      -PLANE_LENGTH / 2,
      12.2,
      (x) => blueTop(x) - 0.012,
      (x) => blueTop(x) + 0.0015,
      hGradient(ctx, 12.2, -PLANE_LENGTH / 2, [
        [0.0, 'rgba(179,241,237,0)'],
        [0.06, 'rgba(179,241,237,0.75)'],
        [0.26, 'rgba(179,241,237,0.96)'],
        [1.0, 'rgba(217,252,248,0.96)'],
      ]),
      92
    );

    // Soft reflected sheen inside the teal band
    fillBand(
      ctx,
      s,
      -PLANE_LENGTH / 2,
      -1.5,
      (x) => tealTop(x) + 0.034,
      (x) => tealTop(x) + 0.048,
      hGradient(ctx, -1.5, -PLANE_LENGTH / 2, [
        [0.0, 'rgba(255,255,255,0)'],
        [0.25, 'rgba(186,255,243,0.16)'],
        [1.0, 'rgba(186,255,243,0.05)'],
      ]),
      48
    );

    // Titles
    sideText(ctx, s, 'C919', 10.55, 0.3, 1.16, {
      fill: '#0a2e4d',
      weight: 800,
      style: 'italic',
      letterSpacing: 0.01,
    });
    sideText(ctx, s, '中国商飞', 13.12, 0.305, 0.355, {
      fill: '#104b72',
      weight: 600,
      family: FONT_CN,
      letterSpacing: 0.13,
    });
    sideText(ctx, s, 'COMAC', 13.12, 0.352, 0.21, {
      fill: '#0d7d95',
      weight: 600,
      letterSpacing: 0.42,
      family: FONT_LATIN,
    });
    sideText(ctx, s, 'B-001A', -12.9, 0.398, 0.25, {
      fill: '#0c3658',
      weight: 600,
      letterSpacing: 0.12,
      alpha: 0.92,
    });
  }
}

function drawEasternLivery(ctx) {
  fillWhiteBase(ctx);

  for (const s of [-1, 1]) {
    // Thin, fading red + blue speed lines below the windows
    const lineTop = (x) => 0.511 + 0.005 * Math.sin((x + 19.45) * 0.17);
    const lineGrad = (alpha) =>
      hGradient(ctx, -9.8, 15.7, [
        [0.0, `rgba(30,79,146,0)`],
        [0.14, `rgba(30,79,146,${alpha})`],
        [0.78, `rgba(30,79,146,${alpha})`],
        [1.0, `rgba(30,79,146,0)`],
      ]);
    fillBand(ctx, s, -9.8, 15.7, lineTop, (x) => lineTop(x) + 0.0048, lineGrad(0.9), 70);
    const redGrad = hGradient(ctx, -8.5, 15.2, [
      [0.0, 'rgba(208,31,51,0)'],
      [0.15, 'rgba(208,31,51,0.9)'],
      [0.78, 'rgba(208,31,51,0.9)'],
      [1.0, 'rgba(208,31,51,0)'],
    ]);
    fillBand(
      ctx,
      s,
      -8.5,
      15.2,
      (x) => lineTop(x) + 0.0095,
      (x) => lineTop(x) + 0.0127,
      redGrad,
      70
    );

    // Bilingual airline titles, red over blue
    sideText(ctx, s, '中國東方航空', 11.35, 0.29, 0.58, {
      fill: '#cf2034',
      weight: 700,
      family: FONT_CN,
      letterSpacing: 0.07,
    });
    sideText(ctx, s, 'CHINA EASTERN', 11.35, 0.386, 0.34, {
      fill: '#1b4b94',
      weight: 700,
      letterSpacing: 0.105,
      family: FONT_LATIN,
    });
    sideText(ctx, s, 'C919', 16.95, 0.53, 0.275, {
      fill: '#162b39',
      weight: 700,
      style: 'italic',
      alpha: 0.9,
    });
    sideText(ctx, s, 'COMAC C919', -13.05, 0.322, 0.27, {
      fill: '#1a3c5d',
      weight: 600,
      letterSpacing: 0.08,
    });
    sideText(ctx, s, 'B-919A', -12.95, 0.402, 0.27, {
      fill: '#142c3c',
      weight: 600,
      letterSpacing: 0.12,
    });
  }
}

function drawBrocadeLivery(ctx) {
  fillBrocadeBase(ctx);

  const goldTop = (x) => 0.765 + 0.1 * Math.sin((x + 6) * 0.14) - 0.0125 * (x + 5);
  const goldThickness = (x) => 0.021 + 0.022 * (0.5 + 0.5 * Math.sin(x * 0.233 + 1.1));
  const tealTop = (x) => 0.84 + 0.085 * Math.sin(x * 0.13 + 0.6);
  const coralTop = (x) => 0.633 + 0.074 * Math.sin(x * 0.2 + 0.9) + 0.0036 * (x + 5);
  const rng = mulberry32(919);
  const dots = Array.from({ length: 150 }, () => ({
    x: lerp(-18.9, 18.9, rng()),
    f: lerp(0.35, 0.965, rng()),
    r: lerp(0.8, 2.6, rng()),
    a: lerp(0.14, 0.55, rng()),
  }));

  for (const s of [-1, 1]) {
    // Broad translucent teal sheen
    fillBand(
      ctx,
      s,
      -PLANE_LENGTH / 2,
      PLANE_LENGTH / 2,
      tealTop,
      (x) => tealTop(x) + 0.135 + 0.035 * Math.sin(x * 0.31 + 0.2),
      hGradient(ctx, -PLANE_LENGTH / 2, PLANE_LENGTH / 2, [
        [0.0, 'rgba(39,158,176,0.16)'],
        [0.3, 'rgba(39,170,188,0.35)'],
        [0.62, 'rgba(45,190,204,0.5)'],
        [0.9, 'rgba(39,158,176,0.12)'],
        [1.0, 'rgba(39,158,176,0)'],
      ]),
      110
    );

    // Fine brocade filigree lines near the belly
    for (let k = 0; k < 5; k++) {
      const top = (x) => 0.845 + k * 0.022 + 0.019 * Math.sin(x * 0.26 + k * 0.72);
      fillBand(
        ctx,
        s,
        -PLANE_LENGTH / 2,
        PLANE_LENGTH / 2,
        top,
        (x) => top(x) + 0.0032,
        hGradient(ctx, -PLANE_LENGTH / 2, PLANE_LENGTH / 2, [
          [0.0, 'rgba(236,194,126,0)'],
          [0.28, `rgba(236,194,126,${0.28 - k * 0.035})`],
          [0.66, `rgba(236,194,126,${0.32 - k * 0.04})`],
          [1.0, 'rgba(236,194,126,0)'],
        ]),
        100
      );
    }

    // Warm vermilion thread
    fillBand(
      ctx,
      s,
      -PLANE_LENGTH / 2,
      PLANE_LENGTH / 2,
      coralTop,
      (x) => coralTop(x) + 0.012 + 0.006 * Math.sin(x * 0.4),
      hGradient(ctx, -PLANE_LENGTH / 2, PLANE_LENGTH / 2, [
        [0.0, 'rgba(225,105,83,0)'],
        [0.15, 'rgba(229,111,86,0.72)'],
        [0.7, 'rgba(229,111,86,0.8)'],
        [1.0, 'rgba(229,111,86,0)'],
      ]),
      100
    );

    // Main liquid-gold ribbon
    fillBand(
      ctx,
      s,
      -PLANE_LENGTH / 2,
      PLANE_LENGTH / 2,
      goldTop,
      (x) => goldTop(x) + goldThickness(x),
      hGradient(ctx, -PLANE_LENGTH / 2, PLANE_LENGTH / 2, [
        [0.0, 'rgba(184,127,67,0)'],
        [0.06, 'rgba(214,157,89,0.82)'],
        [0.32, '#efc98b'],
        [0.56, '#e4b46e'],
        [0.82, '#f2cf93'],
        [0.97, 'rgba(228,180,110,0)'],
        [1.0, 'rgba(228,180,110,0)'],
      ]),
      120
    );
    // Companion hairline
    fillBand(
      ctx,
      s,
      -PLANE_LENGTH / 2,
      PLANE_LENGTH / 2,
      (x) => goldTop(x) - 0.031,
      (x) => goldTop(x) - 0.024,
      hGradient(ctx, -PLANE_LENGTH / 2, PLANE_LENGTH / 2, [
        [0.0, 'rgba(240,204,148,0)'],
        [0.12, 'rgba(240,204,148,0.58)'],
        [0.85, 'rgba(240,204,148,0.58)'],
        [1.0, 'rgba(240,204,148,0)'],
      ]),
      110
    );
    // Warm highlight inside the gold ribbon
    fillBand(
      ctx,
      s,
      -PLANE_LENGTH / 2,
      PLANE_LENGTH / 2,
      (x) => goldTop(x) + goldThickness(x) * 0.36,
      (x) => goldTop(x) + goldThickness(x) * 0.44,
      hGradient(ctx, -PLANE_LENGTH / 2, PLANE_LENGTH / 2, [
        [0.0, 'rgba(255,245,212,0)'],
        [0.25, 'rgba(255,247,219,0.36)'],
        [0.8, 'rgba(255,247,219,0.34)'],
        [1.0, 'rgba(255,245,212,0)'],
      ]),
      110
    );

    // Brocade stars
    for (const d of dots) {
      ctx.globalAlpha = d.a * (s === -1 ? 0.85 : 1);
      ctx.fillStyle = '#f0cf97';
      ctx.beginPath();
      ctx.arc(CX(d.x), CY(s, d.f), d.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Titles
    const goldText = hGradient(ctx, 7.2, 14.0, [
      [0, '#f8e7c4'],
      [0.45, '#f4d8a6'],
      [1, '#e8bd7b'],
    ]);
    sideText(ctx, s, 'C919', 10.7, 0.295, 1.16, {
      fill: goldText,
      weight: 700,
      style: 'italic',
      letterSpacing: 0.015,
    });
    sideText(ctx, s, '云锦', 13.0, 0.3, 0.52, {
      fill: '#f2d6a3',
      weight: 600,
      family: FONT_CN,
      letterSpacing: 0.2,
    });
    sideText(ctx, s, 'YUNJIN  ·  CONCEPT', 13.0, 0.36, 0.18, {
      fill: 'rgba(238,207,158,0.78)',
      weight: 500,
      letterSpacing: 0.23,
      family: FONT_LATIN,
    });
    sideText(ctx, s, 'B-919Y', -12.9, 0.39, 0.25, {
      fill: '#f1d4a0',
      weight: 600,
      letterSpacing: 0.12,
      alpha: 0.9,
    });
  }
}

function addSurfaceShade(ctx, id) {
  // soft ambient occluding gradient near the belly seam
  const strength = id === 'brocade' ? 0.42 : 0.26;
  let g = ctx.createLinearGradient(0, 0, 0, FUS_H * 0.105);
  g.addColorStop(0, `rgba(2,15,23,${strength})`);
  g.addColorStop(1, 'rgba(2,15,23,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, FUS_W, FUS_H * 0.105);
  g = ctx.createLinearGradient(0, FUS_H, 0, FUS_H * 0.895);
  g.addColorStop(0, `rgba(2,15,23,${strength})`);
  g.addColorStop(1, 'rgba(2,15,23,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, FUS_H * 0.895, FUS_W, FUS_H * 0.105);

  // longitudinal form shading: tail and radome fall away from the key light
  g = ctx.createLinearGradient(0, 0, FUS_W * 0.105, 0);
  g.addColorStop(0, 'rgba(3,18,28,0.28)');
  g.addColorStop(0.45, 'rgba(3,18,28,0.1)');
  g.addColorStop(1, 'rgba(3,18,28,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, FUS_W * 0.105, FUS_H);

  g = ctx.createLinearGradient(FUS_W, 0, FUS_W * 0.92, 0);
  g.addColorStop(0, 'rgba(3,18,28,0.14)');
  g.addColorStop(1, 'rgba(3,18,28,0)');
  ctx.fillStyle = g;
  ctx.fillRect(FUS_W * 0.92, 0, FUS_W * 0.08, FUS_H);

  // Cool studio highlight across the crown
  g = ctx.createLinearGradient(0, FUS_H * 0.34, 0, FUS_H * 0.66);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.5, id === 'brocade' ? 'rgba(190,240,255,0.055)' : 'rgba(255,255,255,0.11)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, FUS_H * 0.34, FUS_W, FUS_H * 0.32);
}

function panelPalette(id) {
  if (id === 'brocade') {
    return {
      stroke: 'rgba(236,204,150,0.55)',
      fill: 'rgba(255,255,255,0.035)',
      handle: 'rgba(245,213,166,0.9)',
      window: '#0a1420',
      seam: 'rgba(188,226,234,0.10)',
    };
  }
  return {
    stroke: 'rgba(29,55,72,0.48)',
    fill: 'rgba(255,255,255,0.10)',
    handle: 'rgba(27,49,63,0.82)',
    window: '#132735',
    seam: 'rgba(19,48,64,0.11)',
  };
}

// ---------------------------------------------------------------------------
// Fuselage feature stations (metres, aircraft axes).
//
// Measured from a side-on photograph of B-001A on approach (Wikimedia
// Commons, "COMAC B-001A May 2017"), scaled by the published 5.28 m
// nose-to-nose-gear and 18.75 m nose-to-main-gear distances and corrected for
// the camera standing about 10° ahead of abeam and 11° below the aircraft.
//   · passenger doors L1/R1 centred 4.95 m and L2/R2 30.7 m from the nose
//   · two adjacent Type III overwing exits per side, two frames apart
//   · 41 cabin windows per side at a 0.53 m (21 in) frame pitch
//   · cargo doors on the starboard side only
// `f` is the girth fraction of the centre (0 = crown, 0.5 = widest point) and
// `h` the height measured around the skin.
// ---------------------------------------------------------------------------

const frac = (x, y) => girthFracAt(x, y);
const DOOR_H = 1.85;
function doorSpan(x, height, sill = FLOOR_Y) {
  const f0 = frac(x, sill + height);
  const f1 = frac(x, sill);
  return { f: (f0 + f1) / 2, h: (f1 - f0) / FRAC_PER_M };
}

export const WINDOW_ROW = {
  x0: 12.88, // first window aft of the forward door
  pitch: 0.5288,
  count: 43,
  exitSlots: [16, 17, 18, 19], // frames taken by the two overwing exits
  y: FLOOR_Y + 0.98, // window centre above the floor
  w: 0.23,
  h: 0.33,
};
const windowX = (i) => WINDOW_ROW.x0 - i * WINDOW_ROW.pitch;

export const CABIN_DOORS = [
  { id: 'fwd', x: 14.5, w: 0.88, kind: 'door', ...doorSpan(14.5, DOOR_H) },
  { id: 'aft', x: -11.22, w: 0.86, kind: 'door', ...doorSpan(-11.22, DOOR_H) },
  { id: 'exit1', x: windowX(16.5), w: 0.54, kind: 'exit', ...doorSpan(windowX(16.5), 0.98, WINDOW_ROW.y - 0.49) },
  { id: 'exit2', x: windowX(18.5), w: 0.54, kind: 'exit', ...doorSpan(windowX(18.5), 0.98, WINDOW_ROW.y - 0.49) },
];

// starboard side only; sills 2.09 m (forward) and 2.21 m (aft) above ground
export const CARGO_DOORS = [
  { x: 10.1, w: 1.82, ...doorSpan(10.1, 1.24, 2.09) },
  { x: -3.2, w: 1.82, ...doorSpan(-3.2, 1.2, 2.21) },
];

function forEachCabinWindow(cb) {
  for (let i = 0; i < WINDOW_ROW.count; i++) {
    if (WINDOW_ROW.exitSlots.includes(i)) continue;
    const x = windowX(i);
    cb(x, frac(x, WINDOW_ROW.y));
  }
}

// ---------------------------------------------------------------------------
// Flight-deck glazing: four panes. Each windshield is bounded by two level
// lines on the nose (the glareshield line below, the brow above), the narrow
// centre post and the raked A-pillar; each side window is a trapezoid with a
// long sill, a short top edge and a forward-leaning aft edge.
// Returned as polylines of [x, girth fraction].
// ---------------------------------------------------------------------------

const GLAZING = {
  sillY: 4.38, // windshield lower edge (level)
  browY: 4.94, // windshield upper edge (level)
  post: 0.014, // half-width of the centre post, as girth fraction
  pillar: { top: [17.42, 4.94], base: [17.8, 4.38] },
  side: {
    frontBottom: [17.71, 4.39],
    aftBottom: [16.43, 4.26],
    aftTop: [16.71, 4.81],
    frontTop: [17.25, 4.925],
  },
};

function levelLine(y, xFrom, xTo, n = 10) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const x = lerp(xFrom, xTo, i / n);
    pts.push([x, Math.max(GLAZING.post, frac(x, y))]);
  }
  return pts;
}

function sideLine(a, b, n = 6) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = lerp(a[0], b[0], t);
    pts.push([x, frac(x, lerp(a[1], b[1], t))]);
  }
  return pts;
}

// station where the crown itself is at height y
function crownStation(y) {
  let lo = 17.0;
  let hi = 19.4;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (fuselageTopAt(mid) > y) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

export const COCKPIT_PANES = (() => {
  const g = GLAZING;
  const xBrow = crownStation(g.browY) - 0.02;
  const xSill = crownStation(g.sillY) - 0.02;
  const windshield = [
    ...levelLine(g.browY, xBrow, g.pillar.top[0], 9), // brow, centre → A-pillar
    ...levelLine(g.sillY, g.pillar.base[0], xSill, 14), // sill, A-pillar → centre
  ];
  const s = g.side;
  const side = [
    ...sideLine(s.frontBottom, s.aftBottom, 8),
    ...sideLine(s.aftTop, s.frontTop, 5),
  ];
  return { windshield, side, xBrow, xSill };
})();

function tracePane(ctx, pts, side, r = 16) {
  traceRoundedPoly(
    ctx,
    pts.map((p) => sidePx(null, p, side)),
    r
  );
}

function drawSeams(ctx, id) {
  const pal = panelPalette(id);
  ctx.save();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = pal.seam;
  for (const s of [-1, 1]) {
    for (const x of [-16.0, -10.8, -6.7, -3.4, 4.6, 8.25, 12.0, 15.25, 16.1]) {
      ctx.beginPath();
      ctx.moveTo(CX(x), CY(s, 0.12));
      ctx.lineTo(CX(x), CY(s, 0.92));
      ctx.stroke();
    }
    // a subtle belt-frame line
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const x = lerp(-18.6, 18.6, i / 40);
      const f = 0.79 + 0.008 * Math.sin(x * 0.35);
      const X = CX(x);
      const Y = CY(s, f);
      if (i === 0) ctx.moveTo(X, Y);
      else ctx.lineTo(X, Y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function drawGearBays(ctx) {
  // Dark wells straddling the belly seam. The nose gear swings forward into
  // its bay, so that well runs ahead of the leg; gear-door meshes cover the
  // wells whenever the doors are shut. The main well hides behind the fairing.
  ctx.save();
  ctx.fillStyle = '#071116';
  for (const [x0, x1, half] of [
    [14.0, 16.5, 0.034],
    [-0.5, 1.9, 0.058],
  ]) {
    const x = CX(x0);
    const ww = (x1 - x0) * PX_PER_M;
    roundRectPath(ctx, x, -20, ww, FUS_H * half + 20, 10);
    ctx.fill();
    roundRectPath(ctx, x, FUS_H * (1 - half), ww, FUS_H * half + 20, 10);
    ctx.fill();
  }
  ctx.restore();
}

function drawPassengerWindows(ctx, id) {
  const winW = WINDOW_ROW.w * PX_PER_M;
  const winH = WINDOW_ROW.h * FRAC_PER_M * FRAC_PX;
  const warm = id === 'brocade';
  for (const s of [-1, 1]) {
    forEachCabinWindow((x, f) => {
      const X = CX(x);
      const Y = CY(s, f);
      ctx.save();
      if (warm) {
        ctx.shadowColor = 'rgba(255,195,105,0.55)';
        ctx.shadowBlur = 14;
      }
      roundRectPath(ctx, X - winW / 2, Y - winH / 2, winW, winH, winW * 0.42);
      if (warm) {
        const g = ctx.createLinearGradient(0, Y - winH / 2, 0, Y + winH / 2);
        g.addColorStop(0, '#ffe9b7');
        g.addColorStop(0.5, '#eab768');
        g.addColorStop(1, '#8c5a26');
        ctx.fillStyle = g;
      } else {
        const g = ctx.createLinearGradient(X - winW / 2, Y - winH / 2, X + winW / 2, Y + winH / 2);
        g.addColorStop(0, '#42576a');
        g.addColorStop(0.28, '#1d3142');
        g.addColorStop(1, '#09131c');
        ctx.fillStyle = g;
      }
      ctx.fill();
      ctx.restore();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = warm ? 'rgba(248,225,179,0.52)' : 'rgba(124,148,163,0.52)';
      ctx.stroke();
      // glass glint
      ctx.save();
      ctx.strokeStyle = warm ? 'rgba(255,248,220,0.5)' : 'rgba(205,229,242,0.33)';
      ctx.lineWidth = Math.max(1, winW * 0.06);
      ctx.beginPath();
      ctx.moveTo(X - winW * 0.2, Y - winH * 0.23);
      ctx.lineTo(X + winW * 0.05, Y - winH * 0.26);
      ctx.stroke();
      ctx.restore();
    });
  }
}

function drawCabinDoors(ctx, id) {
  const pal = panelPalette(id);
  const warm = id === 'brocade';
  for (const s of [-1, 1]) {
    for (const d of CABIN_DOORS) {
      const isDoor = d.kind === 'door';
      const wpx = d.w * PX_PER_M;
      const hpx = d.h * FRAC_PER_M * FRAC_PX;
      const X = CX(d.x);
      const Y = CY(s, d.f);
      // inset panel
      roundRectPath(ctx, X - wpx / 2, Y - hpx / 2, wpx, hpx, isDoor ? 11 : 9);
      ctx.fillStyle = pal.fill;
      ctx.fill();
      ctx.lineWidth = isDoor ? 2.4 : 2;
      ctx.strokeStyle = pal.stroke;
      ctx.stroke();
      // inner outline
      roundRectPath(ctx, X - wpx * 0.44, Y - hpx * 0.45, wpx * 0.88, hpx * 0.9, 7);
      ctx.lineWidth = 1;
      ctx.strokeStyle = warm ? 'rgba(243,212,165,0.2)' : 'rgba(42,68,84,0.2)';
      ctx.stroke();

      // door porthole / exit window on the cabin window line
      const wy = CY(s, frac(d.x, WINDOW_ROW.y + (isDoor ? 0.2 : 0)));
      const ww = (isDoor ? 0.2 : WINDOW_ROW.w) * PX_PER_M;
      const wh = (isDoor ? 0.24 : WINDOW_ROW.h) * FRAC_PER_M * FRAC_PX;
      roundRectPath(ctx, X - ww / 2, wy - wh / 2, ww, wh, ww * 0.42);
      ctx.fillStyle = warm ? '#f4cd8e' : pal.window;
      if (warm) {
        ctx.save();
        ctx.shadowColor = 'rgba(255,198,112,0.5)';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.restore();
      } else {
        ctx.fill();
      }
      ctx.lineWidth = 1;
      ctx.strokeStyle = warm ? 'rgba(255,238,198,0.5)' : 'rgba(201,225,238,0.34)';
      ctx.stroke();

      // handle (towards the tail side of the door)
      const hy = CY(s, d.f + (isDoor ? 0.2 : 0.3) * (d.h * FRAC_PER_M));
      const hw = wpx * (isDoor ? 0.23 : 0.28);
      roundRectPath(ctx, X - wpx * 0.3 - hw / 2, hy - Math.max(2.5, hpx * 0.016), hw, Math.max(5, hpx * 0.032), 3);
      ctx.fillStyle = pal.handle;
      ctx.fill();
      // scuff plate along the sill of the floor-level doors
      if (isDoor) {
        ctx.fillStyle = warm ? 'rgba(236,204,150,0.4)' : 'rgba(60,76,88,0.5)';
        ctx.fillRect(X - wpx * 0.52, Y + (s > 0 ? hpx / 2 - 2 : -hpx / 2 - 3), wpx * 1.04, 5);
      }
    }
  }

  // Cargo doors, low on the starboard side only
  for (const c of CARGO_DOORS) {
    const wpx = c.w * PX_PER_M;
    const hpx = c.h * FRAC_PER_M * FRAC_PX;
    const X = CX(c.x);
    const Y = CY(1, c.f);
    roundRectPath(ctx, X - wpx / 2, Y - hpx / 2, wpx, hpx, 8);
    ctx.fillStyle = warm ? 'rgba(5,21,32,0.16)' : 'rgba(255,255,255,0.06)';
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = warm ? 'rgba(236,204,150,0.35)' : 'rgba(35,58,73,0.32)';
    ctx.stroke();
    const hy = CY(1, c.f + 0.3 * c.h * FRAC_PER_M);
    roundRectPath(ctx, X + wpx * 0.26, hy - 3, wpx * 0.14, 6, 3);
    ctx.fillStyle = pal.handle;
    ctx.fill();
  }
}

function drawCockpit(ctx, id) {
  const palette = {
    comac: { stroke: 'rgba(24,42,54,0.82)', dim: 'rgba(6,15,22,0.92)' },
    chinaEastern: { stroke: 'rgba(24,42,54,0.82)', dim: 'rgba(6,15,22,0.92)' },
    brocade: { stroke: 'rgba(238,208,158,0.8)', dim: 'rgba(4,13,22,0.94)' },
  }[id];

  // The C919 has four large panes rather than the usual six: two windshields
  // meeting at a narrow centre post and one side window per pilot.
  for (const s of [-1, 1]) {
    for (const pts of [COCKPIT_PANES.windshield, COCKPIT_PANES.side]) {
      const px = pts.map((p) => sidePx(null, p, s));
      tracePane(ctx, pts, s);
      const ys = px.map((p) => p.y);
      const xs = px.map((p) => p.x);
      const g = ctx.createLinearGradient(Math.max(...xs), 0, Math.min(...xs), 0);
      g.addColorStop(0, '#5f8198');
      g.addColorStop(0.25, '#2d4a5e');
      g.addColorStop(0.65, '#0e2231');
      g.addColorStop(1, '#050e16');
      ctx.fillStyle = g;
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = palette.dim;
      ctx.stroke();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = palette.stroke;
      ctx.stroke();

      // glass glint
      ctx.save();
      tracePane(ctx, pts, s);
      ctx.clip();
      ctx.strokeStyle = 'rgba(214,240,250,0.2)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      const x0 = Math.min(...xs);
      const x1 = Math.max(...xs);
      ctx.moveTo(lerp(x0, x1, 0.25), s > 0 ? Math.max(...ys) : Math.min(...ys));
      ctx.lineTo(lerp(x0, x1, 0.6), s > 0 ? Math.min(...ys) : Math.max(...ys));
      ctx.stroke();
      ctx.restore();
    }
    // wiper parked along the sill beside the centre post
    const xw = COCKPIT_PANES.xSill;
    ctx.strokeStyle = 'rgba(4,10,15,0.85)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(CX(xw - 0.04), CY(s, 0.03));
    ctx.lineTo(CX(xw - 0.46), CY(s, frac(xw - 0.46, GLAZING.sillY) - 0.025));
    ctx.stroke();
  }

  // overhead escape hatch outline, right of the crown above the first officer
  ctx.save();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = id === 'brocade' ? 'rgba(236,204,150,0.35)' : 'rgba(35,58,73,0.3)';
  const hx0 = CX(16.1);
  const hx1 = CX(16.72);
  const hy0 = CY(1, 0.07);
  const hy1 = CY(1, 0.2);
  roundRectPath(ctx, hx0, hy0, hx1 - hx0, hy1 - hy0, 9);
  ctx.stroke();
  ctx.restore();
}

function drawSeal(ctx, x, frac, sizeM = 0.68) {
  const size = sizeM * PX_PER_M;
  const Y = CY(1, frac);
  for (const s of [-1, 1]) {
    const yc = CY(s, frac);
    ctx.save();
    ctx.translate(CX(x) - size / 2, yc - size / 2);
    roundRectPath(ctx, 0, 0, size, size, size * 0.1);
    ctx.fillStyle = '#cf2034';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,236,232,0.6)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    sideText(ctx, s, '全球首架', x, frac - 0.025 * sizeM / 0.68, 0.235, {
      fill: '#fff6ef',
      weight: 700,
      family: FONT_CN,
      letterSpacing: 0.02,
    });
    sideText(ctx, s, 'THE WORLD’S FIRST C919', x, frac + 0.038 * sizeM / 0.68, 0.072, {
      fill: 'rgba(255,244,236,0.92)',
      weight: 700,
      family: FONT_LATIN,
      letterSpacing: 0.04,
    });
  }
}

// Inner sidewall lining for the interior views. It shares the fuselage UVs, so
// windows, doors and the four cockpit panes line up with the livery; the
// cockpit panes are cut out (alpha) so pilots look straight through them.
export function createInteriorLinerTexture(anisotropy = 8, deckX = 15.9) {
  const scale = 0.5;
  const c = makeCanvas(FUS_W * scale, FUS_H * scale);
  const ctx = c.getContext('2d');
  ctx.scale(scale, scale);
  const deckPx = CX(deckX);
  // cabin sidewall: warm off-white with a darker dado below the windows
  const g = ctx.createLinearGradient(0, 0, 0, FUS_H);
  g.addColorStop(0.0, '#d8d6d0');
  g.addColorStop(0.36, '#ecebe6');
  g.addColorStop(0.5, '#eeede8');
  g.addColorStop(0.64, '#ecebe6');
  g.addColorStop(1.0, '#d8d6d0');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, deckPx, FUS_H);
  for (const s of [-1, 1]) {
    const y0 = CY(s, 0.5);
    const y1 = CY(s, 0.62);
    ctx.fillStyle = '#9aa3a8';
    ctx.fillRect(0, Math.min(y0, y1), deckPx, Math.abs(y1 - y0));
  }
  // flight deck: warm light-grey lining, a little darker low on the sidewalls
  const dg = ctx.createLinearGradient(0, 0, 0, FUS_H);
  dg.addColorStop(0.0, '#aaa59c');
  dg.addColorStop(0.24, '#c4bfb5');
  dg.addColorStop(0.5, '#cfcac0');
  dg.addColorStop(0.76, '#c4bfb5');
  dg.addColorStop(1.0, '#aaa59c');
  ctx.fillStyle = dg;
  ctx.fillRect(deckPx, 0, FUS_W - deckPx, FUS_H);

  // windows with a pale sky and a moulded reveal
  const winW = WINDOW_ROW.w * PX_PER_M;
  const winH = WINDOW_ROW.h * FRAC_PER_M * FRAC_PX;
  for (const s of [-1, 1]) {
    forEachCabinWindow((x, f) => {
      const X = CX(x);
      const Y = CY(s, f);
      roundRectPath(ctx, X - winW * 0.85, Y - winH * 0.72, winW * 1.7, winH * 1.44, winW * 0.7);
      ctx.fillStyle = '#c9c7c0';
      ctx.fill();
      roundRectPath(ctx, X - winW / 2, Y - winH / 2, winW, winH, winW * 0.45);
      const sky = ctx.createLinearGradient(0, Y - winH / 2, 0, Y + winH / 2);
      sky.addColorStop(0, s > 0 ? '#9fd0ee' : '#d9eefa');
      sky.addColorStop(1, s > 0 ? '#d9eefa' : '#9fd0ee');
      ctx.fillStyle = sky;
      ctx.fill();
    });
    for (const d of CABIN_DOORS) {
      const isDoor = d.kind === 'door';
      const wpx = d.w * PX_PER_M;
      const hpx = d.h * FRAC_PER_M * FRAC_PX;
      const X = CX(d.x);
      const Y = CY(s, d.f);
      roundRectPath(ctx, X - wpx / 2, Y - hpx / 2, wpx, hpx, 10);
      ctx.fillStyle = isDoor ? '#d4d9dc' : '#dfe3e2';
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = isDoor ? '#c43b3b' : '#e0a73a';
      ctx.stroke();
      const wy = CY(s, frac(d.x, WINDOW_ROW.y + (isDoor ? 0.2 : 0)));
      roundRectPath(ctx, X - winW / 2, wy - winH / 2, winW, winH, winW * 0.45);
      ctx.fillStyle = '#b9def3';
      ctx.fill();
    }
  }

  // cockpit panes are cut clean through
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = '#000';
  for (const s of [-1, 1]) {
    for (const pts of [COCKPIT_PANES.windshield, COCKPIT_PANES.side]) {
      tracePane(ctx, pts, s);
      ctx.fill();
    }
  }
  ctx.restore();

  const tex = canvasTexture(c, { anisotropy, srgb: true });
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function createFuselageTexture(liveryId, anisotropy = 8) {
  const c = makeCanvas(FUS_W, FUS_H);
  const ctx = c.getContext('2d');
  if (liveryId === 'comac') drawComacLivery(ctx);
  else if (liveryId === 'chinaEastern') drawEasternLivery(ctx);
  else drawBrocadeLivery(ctx);

  addSurfaceShade(ctx, liveryId);
  drawSeams(ctx, liveryId);
  drawGearBays(ctx);
  drawPassengerWindows(ctx, liveryId);
  drawCockpit(ctx, liveryId);
  drawCabinDoors(ctx, liveryId);

  if (liveryId === 'chinaEastern') {
    drawSeal(ctx, 15.62, 0.6, 0.68);
  }

  const tex = canvasTexture(c, { anisotropy, srgb: true });
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = anisotropy;
  return tex;
}

// ---------------------------------------------------------------------------
// Fin decal artwork
// ---------------------------------------------------------------------------

function drawWingMark(ctx, x, y, s, primary, secondary, alpha = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.globalAlpha *= alpha;
  // upper petal
  ctx.fillStyle = secondary;
  ctx.beginPath();
  ctx.moveTo(-110, 28);
  ctx.bezierCurveTo(-70, -20, -15, -55, 65, -70);
  ctx.bezierCurveTo(30, -38, -15, 0, -55, 44);
  ctx.bezierCurveTo(-76, 48, -95, 40, -110, 28);
  ctx.closePath();
  ctx.fill();
  // lower/front petal
  ctx.fillStyle = primary;
  ctx.beginPath();
  ctx.moveTo(-75, 42);
  ctx.bezierCurveTo(-30, 0, 30, -35, 105, -48);
  ctx.bezierCurveTo(58, -11, 12, 33, -30, 64);
  ctx.bezierCurveTo(-48, 66, -64, 56, -75, 42);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSwallow(ctx, cx, cy, s) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  // left / blue wing
  ctx.fillStyle = '#1d5298';
  ctx.beginPath();
  ctx.moveTo(-0.06, 0.2);
  ctx.bezierCurveTo(-0.28, -0.02, -0.54, -0.38, -0.94, -0.52);
  ctx.bezierCurveTo(-0.66, -0.1, -0.38, 0.22, -0.04, 0.42);
  ctx.closePath();
  ctx.fill();
  // right / red wing
  ctx.fillStyle = '#d52236';
  ctx.beginPath();
  ctx.moveTo(0.06, 0.2);
  ctx.bezierCurveTo(0.28, -0.02, 0.54, -0.38, 0.94, -0.52);
  ctx.bezierCurveTo(0.66, -0.1, 0.38, 0.22, 0.04, 0.42);
  ctx.closePath();
  ctx.fill();
  // forked tail feathers
  ctx.fillStyle = '#1d5298';
  ctx.beginPath();
  ctx.moveTo(-0.03, 0.32);
  ctx.bezierCurveTo(-0.12, 0.55, -0.32, 0.72, -0.56, 0.82);
  ctx.bezierCurveTo(-0.26, 0.78, -0.06, 0.62, 0.05, 0.43);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d52236';
  ctx.beginPath();
  ctx.moveTo(0.03, 0.32);
  ctx.bezierCurveTo(0.12, 0.55, 0.32, 0.72, 0.56, 0.82);
  ctx.bezierCurveTo(0.26, 0.78, 0.06, 0.62, -0.05, 0.43);
  ctx.closePath();
  ctx.fill();
  // clean central knot
  ctx.fillStyle = '#f8f8f5';
  ctx.beginPath();
  ctx.arc(0, 0.08, 0.095, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCloudCurl(ctx, x, y, s, color, alpha = 1, lw = 7) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = color;
  ctx.globalAlpha *= alpha;
  // lw is expressed in final canvas pixels, not in the scaled local space
  ctx.lineWidth = lw / Math.max(s, 1);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-1.05, 0.5);
  ctx.bezierCurveTo(-1.35, 0.02, -0.88, -0.25, -0.56, 0.03);
  ctx.bezierCurveTo(-0.68, -0.48, -0.04, -0.72, 0.22, -0.34);
  ctx.bezierCurveTo(0.53, -0.78, 1.17, -0.47, 0.94, -0.05);
  ctx.bezierCurveTo(1.44, -0.06, 1.46, 0.54, 0.9, 0.58);
  ctx.bezierCurveTo(0.42, 0.62, 0.03, 0.58, -0.35, 0.56);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0.36, 0.17, 0.25, Math.PI * 0.25, Math.PI * 1.8);
  ctx.stroke();
  ctx.restore();
}

function centeredText(ctx, text, x, y, px, opts = {}) {
  const {
    fill = '#ffffff',
    weight = 700,
    style = 'normal',
    family = FONT_LATIN,
    spacing = 0,
    stroke = null,
    lineWidth = 0,
  } = opts;
  ctx.save();
  ctx.font = `${style} ${weight} ${px}px ${family}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${spacing}px`;
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = 'round';
    ctx.strokeText(text, x, y);
  }
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function createFinDecalTexture(liveryId, anisotropy = 8) {
  const W = 768;
  const H = 1024;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, W, H);

  if (liveryId === 'comac') {
    drawWingMark(ctx, 384, 170, 1.02, '#f4fcfa', '#a1ded8');
    centeredText(ctx, 'C919', 384, 500, 230, {
      fill: '#f7fdfb',
      weight: 800,
      style: 'italic',
      spacing: 2,
    });
    centeredText(ctx, 'COMAC', 384, 664, 54, {
      fill: 'rgba(239,253,249,0.94)',
      weight: 600,
      spacing: 15,
    });
    centeredText(ctx, '中国商飞', 384, 728, 44, {
      fill: 'rgba(236,252,248,0.82)',
      weight: 600,
      family: FONT_CN,
      spacing: 12,
    });
    // subtle bright sweep along the base
    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.strokeStyle = '#d6fff7';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(70, 840);
    ctx.bezierCurveTo(240, 790, 520, 790, 700, 840);
    ctx.stroke();
    ctx.restore();
  } else if (liveryId === 'chinaEastern') {
    drawSwallow(ctx, 384, 395, 228);
    centeredText(ctx, '中國東方航空', 384, 688, 42, {
      fill: '#1b4b94',
      weight: 600,
      family: FONT_CN,
      spacing: 9,
    });
    centeredText(ctx, 'CHINA EASTERN', 384, 748, 43, {
      fill: '#1f4d91',
      weight: 700,
      spacing: 7,
    });
    ctx.save();
    ctx.strokeStyle = 'rgba(206,32,52,0.7)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(274, 792);
    ctx.lineTo(494, 792);
    ctx.stroke();
    ctx.restore();
  } else {
    drawCloudCurl(ctx, 165, 785, 92, '#e3b369', 0.34, 5);
    drawCloudCurl(ctx, 610, 800, 82, '#e3b369', 0.26, 5);
    drawCloudCurl(ctx, 384, 185, 66, '#f0d39c', 0.85, 4);
    centeredText(ctx, '云锦', 384, 306, 84, {
      fill: '#f3d9a5',
      weight: 600,
      family: FONT_CN,
      spacing: 20,
    });
    const grad = ctx.createLinearGradient(200, 0, 570, 0);
    grad.addColorStop(0, '#f6e3bb');
    grad.addColorStop(0.5, '#edc481');
    grad.addColorStop(1, '#dca75b');
    centeredText(ctx, 'C919', 384, 540, 220, {
      fill: grad,
      weight: 800,
      style: 'italic',
      spacing: 2,
    });
    centeredText(ctx, 'YUNJIN  ·  C919', 384, 692, 40, {
      fill: 'rgba(240,214,166,0.8)',
      weight: 500,
      spacing: 9,
    });
    ctx.save();
    ctx.strokeStyle = 'rgba(235,194,128,0.45)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(170, 740);
    ctx.lineTo(598, 740);
    ctx.stroke();
    ctx.restore();
  }

  const tex = canvasTexture(c, { anisotropy, srgb: true });
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = anisotropy;
  return tex;
}

// ---------------------------------------------------------------------------
// Small decals and environmental textures
// ---------------------------------------------------------------------------

export function createNacelleLabelTexture(anisotropy = 8) {
  const c = makeCanvas(512, 128);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 128);
  ctx.font = `700 60px ${FONT_LATIN}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if ('letterSpacing' in ctx) ctx.letterSpacing = '5px';
  ctx.fillStyle = '#163244';
  ctx.fillText('LEAP-1C', 256, 57);
  ctx.fillStyle = 'rgba(21,158,151,0.88)';
  ctx.fillRect(124, 98, 264, 4);
  const tex = canvasTexture(c, { anisotropy, srgb: true });
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function createFloorTexture(anisotropy = 8) {
  const S = 1024;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S * 0.5, S * 0.48, 20, S * 0.5, S * 0.5, S * 0.55);
  g.addColorStop(0, '#1d3d49');
  g.addColorStop(0.32, '#122f3c');
  g.addColorStop(0.7, '#0b202b');
  g.addColorStop(1, '#06141c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);

  // subtle brushed-metal grain
  const rng = mulberry32(190919);
  for (let i = 0; i < 1600; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const a = rng() * 0.035;
    ctx.fillStyle = rng() > 0.5 ? `rgba(175,226,231,${a})` : `rgba(0,8,12,${a * 1.5})`;
    ctx.fillRect(x, y, 1 + rng() * 2, 1 + rng() * 2);
  }
  // faint concentric light pools
  for (const r of [0.22, 0.34, 0.47]) {
    ctx.beginPath();
    ctx.arc(S / 2, S / 2, S * r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(152,220,219,0.055)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  const tex = canvasTexture(c, { anisotropy, srgb: true });
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function arcText(ctx, text, cx, cy, radius, centerAngle, direction = 1, font = `500 25px ${FONT_MONO}`) {
  ctx.save();
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if ('letterSpacing' in ctx) ctx.letterSpacing = '4px';
  const widths = [...text].map((ch) => ctx.measureText(ch).width + 4);
  const total = widths.reduce((a, b) => a + b, 0);
  let dist = -total / 2;
  [...text].forEach((ch, i) => {
    const w = widths[i];
    const mid = dist + w / 2;
    const ang = centerAngle + (direction * mid) / radius;
    const x = cx + Math.cos(ang) * radius;
    const y = cy + Math.sin(ang) * radius;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang + (direction > 0 ? Math.PI / 2 : -Math.PI / 2));
    ctx.fillText(ch, 0, 0);
    ctx.restore();
    dist += w;
  });
  ctx.restore();
}

export function createPadTexture(anisotropy = 8) {
  const S = 2048;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const cx = S / 2;
  const cy = S / 2;
  const R = S * 0.5;
  ctx.clearRect(0, 0, S, S);

  // outer soft halo
  const halo = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R);
  halo.addColorStop(0, 'rgba(90,215,201,0)');
  halo.addColorStop(0.86, 'rgba(90,215,201,0.055)');
  halo.addColorStop(0.965, 'rgba(90,215,201,0.14)');
  halo.addColorStop(1, 'rgba(90,215,201,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, S, S);

  const line = 'rgba(166,236,227,';
  // concentric rings
  const rings = [
    [0.965, 4, 0.58],
    [0.935, 1.5, 0.32],
    [0.895, 1.5, 0.22],
    [0.78, 1.5, 0.26],
    [0.748, 1, 0.14],
    [0.32, 1.5, 0.22],
    [0.3, 1, 0.12],
  ];
  for (const [k, w, a] of rings) {
    ctx.beginPath();
    ctx.arc(cx, cy, R * k, 0, Math.PI * 2);
    ctx.strokeStyle = line + a + ')';
    ctx.lineWidth = w;
    ctx.stroke();
  }
  // dashed precision ring
  ctx.save();
  ctx.setLineDash([4, 14]);
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.845, 0, Math.PI * 2);
  ctx.strokeStyle = line + '0.25)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // ticks around the perimeter
  for (let i = 0; i < 180; i++) {
    const major = i % 15 === 0;
    const mid = i % 5 === 0;
    const ang = (i / 180) * Math.PI * 2 - Math.PI / 2;
    const r1 = R * 0.967;
    const r2 = R * (major ? 0.997 : mid ? 0.987 : 0.978);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
    ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
    ctx.strokeStyle = line + (major ? '0.68' : mid ? '0.42' : '0.22') + ')';
    ctx.lineWidth = major ? 4 : 2;
    ctx.stroke();
  }

  // crosshair axes
  ctx.strokeStyle = line + '0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - R * 0.925, cy);
  ctx.lineTo(cx + R * 0.925, cy);
  ctx.moveTo(cx, cy - R * 0.925);
  ctx.lineTo(cx, cy + R * 0.925);
  ctx.stroke();

  // instrument-like labels
  ctx.fillStyle = line + '0.55)';
  arcText(ctx, 'C919  //  INTERACTIVE AIRFRAME STUDY', cx, cy, R * 0.872, -Math.PI / 2, 1);
  arcText(
    ctx,
    'LENGTH 38.90 M   ·   WINGSPAN 35.80 M   ·   HEIGHT 11.95 M   ·   RANGE 4,075–5,555 KM',
    cx,
    cy,
    R * 0.889,
    Math.PI / 2,
    -1,
    `500 23px ${FONT_MONO}`
  );

  // cardinal markers
  ctx.font = `600 28px ${FONT_MONO}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = line + '0.62)';
  ctx.fillText('NOSE', cx + R * 0.825, cy);
  ctx.fillText('TAIL', cx - R * 0.825, cy);
  ctx.fillText('PORT', cx, cy + R * 0.825);
  ctx.fillText('STBD', cx, cy - R * 0.825);

  // inner compass ticks
  for (let i = 0; i < 36; i++) {
    const ang = (i / 36) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * R * 0.748, cy + Math.sin(ang) * R * 0.748);
    ctx.lineTo(cx + Math.cos(ang) * R * 0.77, cy + Math.sin(ang) * R * 0.77);
    ctx.strokeStyle = line + '0.26)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  const tex = canvasTexture(c, { anisotropy, srgb: true });
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function createGlowTexture() {
  const S = 128;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.15, 'rgba(255,255,255,0.9)');
  g.addColorStop(0.38, 'rgba(255,255,255,0.32)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  return canvasTexture(c, { srgb: false, anisotropy: 1 });
}

export function createCloudTexture(seed = 1) {
  const W = 512;
  const H = 256;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const rng = mulberry32(seed * 9973 + 17);
  ctx.clearRect(0, 0, W, H);
  ctx.save();
  ctx.filter = 'blur(4px)';
  // long flat base
  for (let i = 0; i < 16; i++) {
    const x = lerp(64, W - 64, i / 15) + (rng() - 0.5) * 20;
    const r = 65 + rng() * 38;
    const g = ctx.createRadialGradient(x, 182, 0, x, 182, r);
    g.addColorStop(0, 'rgba(255,255,255,0.32)');
    g.addColorStop(0.55, 'rgba(250,253,255,0.13)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save();
    ctx.translate(x, 182);
    ctx.scale(1.45, 0.55);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // billowing towers
  for (let i = 0; i < 24; i++) {
    const t = rng();
    const center = 1 - Math.pow(Math.abs(t * 2 - 1), 1.5);
    const x = 95 + t * (W - 190) + (rng() - 0.5) * 26;
    const r = (36 + rng() * 40) * (0.62 + center * 0.68);
    const y = 162 - center * (30 + rng() * 65);
    const g = ctx.createRadialGradient(x - r * 0.15, y - r * 0.2, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0.8)');
    g.addColorStop(0.42, 'rgba(252,254,255,0.46)');
    g.addColorStop(0.8, 'rgba(247,252,255,0.1)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  return canvasTexture(c, { srgb: true, anisotropy: 2 });
}

export function createSunTexture() {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,250,236,1)');
  g.addColorStop(0.12, 'rgba(255,241,205,0.9)');
  g.addColorStop(0.32, 'rgba(255,223,166,0.3)');
  g.addColorStop(0.65, 'rgba(255,212,154,0.08)');
  g.addColorStop(1, 'rgba(255,210,160,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  return canvasTexture(c, { srgb: true, anisotropy: 1 });
}

// Exposed to sync palette / test hooks where helpful
export const _canvasHelpers = { CX, CY, mulberry32 };
