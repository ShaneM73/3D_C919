import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Flight-deck artwork: display formats, panel faces with legends, and the
// instanced knobs, switches and guards that stand proud of those faces.
//
// Arrangement follows photographs of the delivered C919 flight deck. Legends,
// switch counts and display contents are illustrative, not COMAC drawings.
// ---------------------------------------------------------------------------

export function canvasTex(w, h, draw, { aniso = 8 } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  return t;
}

function rng(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------------
// Surface textures (tileable grain for bump / colour variation)
// ---------------------------------------------------------------------------

function noiseCanvas(size, seed, octaves, draw) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const r = rng(seed);
  draw(ctx, size, r, octaves);
  return c;
}

function repeatTex(canvas, repeat, srgb = false) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 4;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// soft blobs drawn with wrap-around so the tile repeats cleanly
function blobs(ctx, size, r, count, rMin, rMax, light, dark) {
  for (let i = 0; i < count; i++) {
    const x = r() * size;
    const y = r() * size;
    const rad = rMin + r() * (rMax - rMin);
    const v = r() < 0.5 ? light : dark;
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        const g = ctx.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rad);
        g.addColorStop(0, v);
        g.addColorStop(1, 'rgba(128,128,128,0)');
        ctx.fillStyle = g;
        ctx.fillRect(x + ox - rad, y + oy - rad, rad * 2, rad * 2);
      }
    }
  }
}

export function createSurfaceTextures() {
  // leather: fine pebbled grain with a few creases
  const leather = noiseCanvas(256, 11, 1, (ctx, s, r) => {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, s, s);
    blobs(ctx, s, r, 1400, 2, 5, 'rgba(170,170,170,0.5)', 'rgba(90,90,90,0.5)');
  });
  // sheepskin: coarse curly tufts
  const wool = noiseCanvas(256, 23, 1, (ctx, s, r) => {
    ctx.fillStyle = '#7a7a7a';
    ctx.fillRect(0, 0, s, s);
    blobs(ctx, s, r, 520, 6, 15, 'rgba(235,235,235,0.75)', 'rgba(40,40,40,0.7)');
    blobs(ctx, s, r, 900, 2, 5, 'rgba(250,250,250,0.6)', 'rgba(60,60,60,0.5)');
  });
  const woolColor = noiseCanvas(256, 29, 1, (ctx, s, r) => {
    ctx.fillStyle = '#a39d93';
    ctx.fillRect(0, 0, s, s);
    blobs(ctx, s, r, 420, 6, 16, 'rgba(196,190,178,0.8)', 'rgba(122,116,107,0.75)');
    blobs(ctx, s, r, 700, 2, 5, 'rgba(214,208,197,0.6)', 'rgba(132,126,117,0.5)');
  });
  // carpet / fabric speckle
  const carpet = noiseCanvas(128, 37, 1, (ctx, s, r) => {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 5200; i++) {
      const v = 70 + Math.floor(r() * 120);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(r() * s, r() * s, 1.6, 1.6);
    }
  });
  // moulded plastic: very fine stipple
  const plastic = noiseCanvas(128, 41, 1, (ctx, s, r) => {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 3600; i++) {
      const v = 108 + Math.floor(r() * 44);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(r() * s, r() * s, 1.2, 1.2);
    }
  });
  return {
    leather: repeatTex(leather, 5),
    wool: repeatTex(wool, 2.2),
    woolColor: repeatTex(woolColor, 2.2, true),
    carpet: repeatTex(carpet, 9),
    plastic: repeatTex(plastic, 7),
  };
}

// ---------------------------------------------------------------------------
// Display formats
// ---------------------------------------------------------------------------

function drawPfd(ctx, x, y, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = '#05080b';
  ctx.fillRect(x, y, w, h);
  const ah = h * 0.6;
  const ax0 = x + w * 0.2;
  const aw = w * 0.6;
  const horizon = y + h * 0.08 + ah * 0.52;
  // attitude
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(ax0, y + h * 0.08, aw, ah, 10);
  ctx.clip();
  ctx.fillStyle = '#1f8fe6';
  ctx.fillRect(ax0, y, aw, horizon - y);
  ctx.fillStyle = '#8c4a1f';
  ctx.fillRect(ax0, horizon, aw, h);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(ax0, horizon);
  ctx.lineTo(ax0 + aw, horizon);
  for (const k of [-2, -1, 1, 2]) {
    const hw = k % 2 ? aw * 0.07 : aw * 0.13;
    ctx.moveTo(ax0 + aw / 2 - hw, horizon + k * ah * 0.11);
    ctx.lineTo(ax0 + aw / 2 + hw, horizon + k * ah * 0.11);
  }
  ctx.stroke();
  ctx.restore();
  // aircraft symbol and flight director
  ctx.strokeStyle = '#ffd400';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(ax0 + aw * 0.22, horizon);
  ctx.lineTo(ax0 + aw * 0.4, horizon);
  ctx.moveTo(ax0 + aw * 0.6, horizon);
  ctx.lineTo(ax0 + aw * 0.78, horizon);
  ctx.stroke();
  ctx.strokeStyle = '#ff3cf2';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(ax0 + aw * 0.3, horizon - 5);
  ctx.lineTo(ax0 + aw * 0.7, horizon - 5);
  ctx.moveTo(ax0 + aw * 0.52, horizon - ah * 0.2);
  ctx.lineTo(ax0 + aw * 0.52, horizon + ah * 0.2);
  ctx.stroke();
  // speed and altitude tapes
  const tape = (tx, val, left) => {
    ctx.fillStyle = '#3a444e';
    ctx.fillRect(tx, y + h * 0.08, w * 0.15, ah);
    ctx.strokeStyle = '#d7dde2';
    ctx.lineWidth = 1.5;
    for (let k = 0; k < 9; k++) {
      const ty = y + h * 0.08 + (ah * (k + 0.5)) / 9;
      ctx.beginPath();
      ctx.moveTo(left ? tx + w * 0.12 : tx, ty);
      ctx.lineTo(left ? tx + w * 0.15 : tx + w * 0.03, ty);
      ctx.stroke();
    }
    ctx.fillStyle = '#000';
    ctx.fillRect(tx + 2, horizon - h * 0.045, w * 0.15 - 4, h * 0.09);
    ctx.strokeStyle = '#ffd400';
    ctx.strokeRect(tx + 2, horizon - h * 0.045, w * 0.15 - 4, h * 0.09);
    ctx.fillStyle = '#fff';
    ctx.font = `bold ${Math.round(h * 0.06)}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText(val, tx + w * 0.075, horizon + h * 0.022);
  };
  tape(x + w * 0.03, '250', true);
  tape(x + w * 0.82, '12000', false);
  // flight-mode annunciator
  ctx.font = `bold ${Math.round(h * 0.045)}px Arial`;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#33e05a';
  ['SPD', 'HDG', 'ALT', 'AP1'].forEach((t, i) => ctx.fillText(t, x + w * (0.2 + i * 0.2), y + h * 0.055));
  // heading rose
  const cx = x + w * 0.5;
  const cy = y + h * 1.08;
  const rr = h * 0.36;
  ctx.fillStyle = '#10161b';
  ctx.beginPath();
  ctx.arc(cx, cy, rr, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = '#e8ecef';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, rr, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();
  for (let a = 1.08; a < 1.93; a += 0.06) {
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a * Math.PI) * rr, cy + Math.sin(a * Math.PI) * rr);
    ctx.lineTo(cx + Math.cos(a * Math.PI) * rr * 0.9, cy + Math.sin(a * Math.PI) * rr * 0.9);
    ctx.stroke();
  }
  ctx.strokeStyle = '#ff3cf2';
  ctx.beginPath();
  ctx.moveTo(cx, cy - rr);
  ctx.lineTo(cx, cy - rr * 0.45);
  ctx.stroke();
  ctx.restore();
}

function textRows(ctx, x, y, w, rows, lh, size, colors) {
  ctx.font = `${size}px Arial`;
  ctx.textAlign = 'left';
  rows.forEach((row, i) => {
    ctx.fillStyle = colors[i % colors.length];
    ctx.fillText(row, x, y + i * lh, w);
  });
}

// Info / clock window beside the PFD (dark blue-violet field)
function drawInfoWindow(ctx, x, y, w, h) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#231c3a');
  g.addColorStop(1, '#14122a');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#c7b8ff';
  ctx.font = `bold ${Math.round(h * 0.05)}px Arial`;
  ctx.textAlign = 'left';
  ctx.fillText('MU 9191', x + w * 0.08, y + h * 0.1);
  textRows(
    ctx,
    x + w * 0.08,
    y + h * 0.2,
    w * 0.84,
    ['UTC 06:42', 'ZSSS → ZBAA', 'GW 68.4 T', 'TAT +12 °C', 'SAT −41 °C', 'VHF1 124.875', 'QNH 1013'],
    h * 0.085,
    Math.round(h * 0.045),
    ['#e3dcff', '#b9a9ee']
  );
  ctx.strokeStyle = '#6c5db0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x + w * 0.72, y + h * 0.84, h * 0.09, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + w * 0.72, y + h * 0.84);
  ctx.lineTo(x + w * 0.72, y + h * 0.77);
  ctx.moveTo(x + w * 0.72, y + h * 0.84);
  ctx.lineTo(x + w * 0.79, y + h * 0.86);
  ctx.stroke();
}

function drawEicas(ctx, x, y, w, h) {
  ctx.fillStyle = '#05080b';
  ctx.fillRect(x, y, w, h);
  const dial = (cx, cy, r, v, label) => {
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#d6dde2';
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 0.8, Math.PI * 2.05);
    ctx.stroke();
    ctx.strokeStyle = '#ff3b30';
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 1.95, Math.PI * 2.05);
    ctx.stroke();
    const a = Math.PI * (0.8 + 1.25 * v);
    ctx.strokeStyle = '#33e05a';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    ctx.stroke();
    ctx.fillStyle = '#33e05a';
    ctx.font = `bold ${Math.round(r * 0.5)}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText((v * 100).toFixed(1), cx + r * 0.2, cy + r * 0.7);
    ctx.fillStyle = '#9fb0bb';
    ctx.font = `${Math.round(r * 0.38)}px Arial`;
    ctx.fillText(label, cx, cy - r * 1.15);
  };
  const r = Math.min(w, h) * 0.13;
  dial(x + w * 0.27, y + h * 0.26, r, 0.82, 'N1');
  dial(x + w * 0.73, y + h * 0.26, r, 0.82, 'N1');
  dial(x + w * 0.27, y + h * 0.62, r * 0.8, 0.55, 'EGT');
  dial(x + w * 0.73, y + h * 0.62, r * 0.8, 0.56, 'EGT');
  ctx.fillStyle = '#d6dde2';
  ctx.font = `${Math.round(h * 0.045)}px Arial`;
  ctx.textAlign = 'center';
  ctx.fillText('N2 91.2      91.0', x + w * 0.5, y + h * 0.83);
  ctx.fillText('FF 1240    1236', x + w * 0.5, y + h * 0.9);
  ctx.fillStyle = '#33e05a';
  ctx.fillText('FOB 14 200 KG', x + w * 0.5, y + h * 0.97);
}

function drawCasList(ctx, x, y, w, h) {
  ctx.fillStyle = '#05080b';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#2c3640';
  ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);
  const rows = [
    ['PARK BRAKE ON', '#33e05a'],
    ['APU RUNNING', '#33e05a'],
    ['SEAT BELTS', '#e8ecef'],
    ['NO SMOKING', '#e8ecef'],
    ['CAB ALT 6400 FT', '#e8ecef'],
    ['FLAPS 0', '#3fd0ff'],
    ['GEAR DOWN', '#33e05a'],
    ['DOORS CLOSED', '#33e05a'],
    ['HYD 1 2 3  3000', '#e8ecef'],
    ['ELEC AC BUS OK', '#e8ecef'],
    ['FUEL X-FEED OFF', '#e8ecef'],
  ];
  ctx.font = `${Math.round(h * 0.052)}px Arial`;
  ctx.textAlign = 'left';
  rows.forEach(([t, c], i) => {
    ctx.fillStyle = c;
    ctx.fillText(t, x + w * 0.07, y + h * (0.1 + i * 0.078), w * 0.86);
  });
}

function drawFmsText(ctx, x, y, w, h) {
  ctx.fillStyle = '#05080b';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#3fd0ff';
  ctx.font = `bold ${Math.round(h * 0.055)}px Arial`;
  ctx.textAlign = 'left';
  ctx.fillText('ACT RTE 1', x + w * 0.06, y + h * 0.09);
  const rows = [];
  ['ZSSS/35L', 'PIKAS', 'SASAN', 'LAMEN', 'OLGAP', 'DALIM', 'VYK', 'ZBAA/36R'].forEach((wp, i) => {
    rows.push(`${wp.padEnd(9)} ${String(18 + i * 37).padStart(4)}NM`);
  });
  textRows(ctx, x + w * 0.06, y + h * 0.2, w * 0.9, rows, h * 0.092, Math.round(h * 0.052), ['#e8ecef', '#33e05a']);
}

function drawNd(ctx, x, y, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = '#05080b';
  ctx.fillRect(x, y, w, h);
  const cx = x + w * 0.5;
  const cy = y + h * 0.56;
  const rr = Math.min(w, h) * 0.4;
  ctx.strokeStyle = '#e8ecef';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, rr, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([5, 7]);
  ctx.beginPath();
  ctx.arc(cx, cy, rr * 0.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  for (let k = 0; k < 36; k++) {
    const a = (k / 36) * Math.PI * 2;
    const r0 = rr * (k % 3 ? 0.94 : 0.88);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    ctx.lineTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.stroke();
  }
  ctx.strokeStyle = '#ff3cf2';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + rr * 0.18, cy - rr * 0.5);
  ctx.lineTo(cx + rr * 0.05, cy - rr * 0.98);
  ctx.stroke();
  ctx.strokeStyle = '#ffd400';
  ctx.beginPath();
  ctx.moveTo(cx, cy - rr * 0.14);
  ctx.lineTo(cx, cy + rr * 0.1);
  ctx.moveTo(cx - rr * 0.1, cy - rr * 0.03);
  ctx.lineTo(cx + rr * 0.1, cy - rr * 0.03);
  ctx.stroke();
  ctx.fillStyle = '#33e05a';
  ctx.font = `bold ${Math.round(h * 0.05)}px Arial`;
  ctx.textAlign = 'left';
  ctx.fillText('GS 412', x + w * 0.05, y + h * 0.08);
  ctx.textAlign = 'right';
  ctx.fillText('SASAN 42', x + w * 0.95, y + h * 0.08);
  ctx.restore();
}

function bezel(ctx, w, h) {
  ctx.fillStyle = '#020304';
  ctx.fillRect(0, 0, w, h);
}

// Outboard display: information window + PFD. `mirror` puts the PFD inboard
// for the first officer.
export function outerDisplayTexture(mirror) {
  return canvasTex(768, 480, (ctx, w, h) => {
    bezel(ctx, w, h);
    const iw = w * 0.33;
    if (mirror) {
      drawPfd(ctx, 4, 4, w - iw - 8, h - 8);
      drawInfoWindow(ctx, w - iw, 4, iw - 4, h - 8);
    } else {
      drawInfoWindow(ctx, 4, 4, iw - 4, h - 8);
      drawPfd(ctx, iw + 4, 4, w - iw - 8, h - 8);
    }
  });
}

// Captain's inboard display: engine indication + crew-alerting list.
export function engineDisplayTexture() {
  return canvasTex(768, 480, (ctx, w, h) => {
    bezel(ctx, w, h);
    drawCasList(ctx, 4, 4, w * 0.5 - 6, h - 8);
    drawEicas(ctx, w * 0.5 + 2, 4, w * 0.5 - 6, h - 8);
  });
}

// First officer's inboard display: flight-plan text + navigation rose.
export function navDisplayTexture() {
  return canvasTex(768, 480, (ctx, w, h) => {
    bezel(ctx, w, h);
    drawFmsText(ctx, 4, 4, w * 0.42 - 6, h - 8);
    drawNd(ctx, w * 0.42 + 2, 4, w * 0.58 - 6, h - 8);
  });
}

// Lower centre display: electronic checklist and route pages.
export function lowerDisplayTexture() {
  return canvasTex(768, 480, (ctx, w, h) => {
    bezel(ctx, w, h);
    ctx.fillStyle = '#0a0f14';
    ctx.fillRect(4, 4, w - 8, h - 8);
    const half = w / 2;
    const header = (x, title, tabs) => {
      ctx.fillStyle = '#1b2a3a';
      ctx.fillRect(x + 6, 8, half - 12, 30);
      ctx.fillStyle = '#dfe6ea';
      ctx.font = 'bold 17px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(title, x + 14, 29);
      tabs.forEach((t, i) => {
        ctx.strokeStyle = i === 0 ? '#33e05a' : '#7f8c95';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 10 + i * 90, 46, 82, 24);
        ctx.fillStyle = i === 0 ? '#33e05a' : '#cfd8dd';
        ctx.font = '13px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(t, x + 51 + i * 90, 63);
      });
    };
    header(0, 'CHECKLIST · BEFORE START', ['Normal', 'Abnormal', 'Emerg', 'Reset']);
    header(half, 'FLIGHT PLAN · ROUTE 1', ['Lateral', 'Vertical', 'Perf', 'Plan']);
    const items = ['Cockpit preparation', 'Oxygen', 'Passenger signs', 'Flight instruments', 'QNH', 'Autobrake', 'Parking brake', 'Fuel quantity', 'Take-off data', 'Windows / doors', 'Beacon', 'Thrust levers'];
    ctx.font = '15px Arial';
    for (let i = 0; i < items.length; i++) {
      const y = 100 + i * 30;
      ctx.textAlign = 'left';
      ctx.fillStyle = i < 4 ? '#33e05a' : '#e8ecef';
      ctx.fillText(items[i], 16, y);
      ctx.textAlign = 'right';
      ctx.fillText(i < 4 ? 'CHECKED ✓' : '. . . . . SET', half - 14, y);
      ctx.textAlign = 'left';
      ctx.fillStyle = i === 2 ? '#3fd0ff' : '#e8ecef';
      ctx.fillText(`WPT${String(i + 1).padStart(2, '0')}   ${(15.1 + i * 3.2).toFixed(1)}   FL${210 + i * 10}   ${(1450.5 - i * 36).toFixed(1)}`, half + 16, y);
    }
    ctx.strokeStyle = '#4b5660';
    ctx.beginPath();
    ctx.moveTo(half, 44);
    ctx.lineTo(half, h - 10);
    ctx.stroke();
  });
}

export function standbyTexture() {
  return canvasTex(192, 224, (ctx, w, h) => {
    bezel(ctx, w, h);
    ctx.fillStyle = '#1f8fe6';
    ctx.fillRect(6, 6, w - 12, h * 0.5);
    ctx.fillStyle = '#8c4a1f';
    ctx.fillRect(6, h * 0.5, w - 12, h * 0.42);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(6, h * 0.5);
    ctx.lineTo(w - 6, h * 0.5);
    ctx.stroke();
    ctx.strokeStyle = '#ffd400';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(w * 0.25, h * 0.5);
    ctx.lineTo(w * 0.42, h * 0.5);
    ctx.moveTo(w * 0.58, h * 0.5);
    ctx.lineTo(w * 0.75, h * 0.5);
    ctx.stroke();
    ctx.fillStyle = '#000';
    ctx.fillRect(6, h * 0.42, 40, 30);
    ctx.fillRect(w - 52, h * 0.42, 46, 30);
    ctx.fillStyle = '#33e05a';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('250', 26, h * 0.42 + 22);
    ctx.fillText('12000', w - 29, h * 0.42 + 22, 44);
  });
}

export function radioDisplayTexture(title, accent = '#3fd0ff') {
  return canvasTex(256, 160, (ctx, w, h) => {
    ctx.fillStyle = '#060b12';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#14263c';
    ctx.fillRect(0, 0, w, 30);
    ctx.fillStyle = accent;
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(title, 10, 22);
    ctx.fillStyle = '#33e05a';
    ctx.font = 'bold 26px monospace';
    ctx.fillText('124.875', 10, 66);
    ctx.fillStyle = '#e8ecef';
    ctx.fillText('118.050', 140, 66);
    ctx.fillStyle = accent;
    ctx.font = '18px monospace';
    ctx.fillText('NAV 117.50   ADF 1492', 10, 100);
    ctx.fillStyle = '#ffb347';
    ctx.fillText('ATC 1200   TCAS STBY', 10, 134);
  });
}

export function efbTexture() {
  return canvasTex(512, 360, (ctx, w, h) => {
    ctx.fillStyle = '#f4f3ee';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#263445';
    ctx.fillRect(0, 0, w, 30);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 16px Arial';
    ctx.fillText('ZSSS  ILS 35L · AIRPORT CHART', 12, 21);
    ctx.strokeStyle = '#9aa4ad';
    ctx.lineWidth = 1;
    for (let i = 0; i < 9; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 50 + i * 38);
      ctx.lineTo(w, 50 + i * 38);
      ctx.stroke();
    }
    ctx.strokeStyle = '#2d5d9a';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(90, h - 50);
    ctx.lineTo(w - 120, 80);
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#5f7d55';
    ctx.beginPath();
    ctx.moveTo(150, h - 40);
    ctx.lineTo(w - 60, 110);
    ctx.stroke();
    ctx.strokeStyle = '#b44';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(w * 0.62, h * 0.5, 20 + i * 22, 0, Math.PI * 2);
      ctx.stroke();
    }
  });
}

// ---------------------------------------------------------------------------
// Panel faces with legends + proud 3D controls
// ---------------------------------------------------------------------------

export const PANEL_INK = '#e9e5dc';
const LIT = { white: '#f3f0e6', amber: '#ffb020', red: '#ff453a', green: '#35d36a', blue: '#4bb8ff' };

export class PartBatch {
  constructor() {
    this.kinds = new Map();
  }
  add(kind, matrix) {
    if (!this.kinds.has(kind)) this.kinds.set(kind, []);
    this.kinds.get(kind).push(matrix.clone());
  }
  build(parent, defs) {
    for (const [kind, matrices] of this.kinds) {
      const def = defs[kind];
      if (!def) continue;
      const inst = new THREE.InstancedMesh(def.geo, def.mat, matrices.length);
      matrices.forEach((m, i) => inst.setMatrixAt(i, m));
      inst.instanceMatrix.needsUpdate = true;
      inst.computeBoundingSphere();
      inst.castShadow = false;
      inst.receiveShadow = false;
      inst.userData.noOcclude = true;
      inst.name = `deck-${kind}`;
      parent.add(inst);
    }
  }
}

// Geometry + material for each kind of proud control (axis along local +Y).
export function createPartDefs() {
  const std = (color, rough, metal = 0.05, extra = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  const ivory = std(0xd9cdb6, 0.55, 0.02, { emissive: 0x3a3428, emissiveIntensity: 0.35 });
  const black = std(0x141516, 0.5, 0.1, { emissive: 0x0b0b0c, emissiveIntensity: 0.4 });
  const red = std(0xc0241f, 0.45, 0.05, { emissive: 0x4a0a08, emissiveIntensity: 0.5 });
  const metal = std(0xa8adb1, 0.35, 0.8);
  const knob = (r, h) => {
    const g = new THREE.CylinderGeometry(r * 0.86, r, h, 18);
    g.translate(0, h / 2, 0);
    return g;
  };
  const paddle = new THREE.CapsuleGeometry(0.0062, 0.022, 3, 10);
  paddle.translate(0, 0.017, 0);
  const lever = new THREE.CylinderGeometry(0.0028, 0.004, 0.02, 8);
  lever.translate(0, 0.01, 0);
  const guard = new THREE.BoxGeometry(0.024, 0.014, 0.03);
  guard.translate(0, 0.007, 0);
  const key = new THREE.BoxGeometry(0.0125, 0.004, 0.0125);
  key.translate(0, 0.002, 0);
  return {
    knobIvory: { geo: knob(0.0105, 0.018), mat: ivory },
    knobIvoryLg: { geo: knob(0.017, 0.024), mat: ivory },
    knobBlack: { geo: knob(0.0105, 0.018), mat: black },
    knobBlackLg: { geo: knob(0.016, 0.022), mat: black },
    paddle: { geo: paddle, mat: ivory },
    toggle: { geo: lever, mat: metal },
    guard: { geo: guard, mat: red },
    key: { geo: key, mat: black },
    mats: { ivory, black, red, metal },
  };
}

// A flat panel: legends are painted on a canvas, proud controls are recorded
// and instanced when the panel is mounted. Coordinates are metres from the
// panel's lower-left corner as its reader sees it (u right, v up).
export class Panel {
  constructor(w, h, { ppm = 1100, bg = '#2c2724', ink = PANEL_INK } = {}) {
    this.w = w;
    this.h = h;
    this.ppm = ppm;
    this.ink = ink;
    this.canvas = document.createElement('canvas');
    this.canvas.width = Math.round(w * ppm);
    this.canvas.height = Math.round(h * ppm);
    this.ctx = this.canvas.getContext('2d');
    this.ctx.fillStyle = bg;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    this.parts = [];
  }
  X(u) {
    return u * this.ppm;
  }
  Y(v) {
    return (this.h - v) * this.ppm;
  }
  fill(u0, v0, u1, v1, color) {
    this.ctx.fillStyle = color;
    this.ctx.fillRect(this.X(u0), this.Y(v1), (u1 - u0) * this.ppm, (v1 - v0) * this.ppm);
    return this;
  }
  // sub-panel outline with corner fasteners
  frame(u0, v0, u1, v1, { title = '', fill = null } = {}) {
    const { ctx } = this;
    const x = this.X(u0);
    const y = this.Y(v1);
    const w = (u1 - u0) * this.ppm;
    const h = (v1 - v0) * this.ppm;
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fillRect(x, y, w, h);
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 3.5, y + 3.5, w - 7, h - 7);
    ctx.fillStyle = '#8a8f93';
    for (const [fx, fy] of [
      [x + 8, y + 8],
      [x + w - 8, y + 8],
      [x + 8, y + h - 8],
      [x + w - 8, y + h - 8],
    ]) {
      ctx.beginPath();
      ctx.arc(fx, fy, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
    if (title) this.label((u0 + u1) / 2, v1 - 0.012, title, 0.0075);
    return this;
  }
  label(u, v, text, size = 0.0065, { color = this.ink, align = 'center', bold = true } = {}) {
    const { ctx } = this;
    ctx.fillStyle = color;
    ctx.font = `${bold ? 'bold ' : ''}${Math.max(6, Math.round(size * this.ppm))}px Arial`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(text, this.X(u), this.Y(v));
    ctx.textBaseline = 'alphabetic';
    return this;
  }
  line(points, { color = this.ink, width = 0.0016 } = {}) {
    const { ctx } = this;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1.2, width * this.ppm);
    ctx.lineJoin = 'round';
    ctx.beginPath();
    points.forEach(([u, v], i) => (i ? ctx.lineTo(this.X(u), this.Y(v)) : ctx.moveTo(this.X(u), this.Y(v))));
    ctx.stroke();
    return this;
  }
  // square push-button with a white frame; `lit` shows an annunciator bar
  button(u, v, { size = 0.02, lit = null, label = '', sub = '' } = {}) {
    const { ctx } = this;
    const s = size * this.ppm;
    const x = this.X(u) - s / 2;
    const y = this.Y(v) - s / 2;
    ctx.fillStyle = '#0d0e0f';
    ctx.fillRect(x, y, s, s);
    ctx.strokeStyle = this.ink;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x + 1, y + 1, s - 2, s - 2);
    if (lit) {
      ctx.fillStyle = LIT[lit] || lit;
      ctx.fillRect(x + s * 0.18, y + s * 0.2, s * 0.64, s * 0.22);
    }
    if (sub) {
      ctx.fillStyle = 'rgba(233,229,220,0.55)';
      ctx.fillRect(x + s * 0.22, y + s * 0.62, s * 0.56, s * 0.1);
    }
    if (label) this.label(u, v + size * 0.5 + 0.007, label, 0.0058);
    return this;
  }
  screen(u0, v0, u1, v1, draw) {
    const { ctx } = this;
    const x = this.X(u0);
    const y = this.Y(v1);
    const w = (u1 - u0) * this.ppm;
    const h = (v1 - v0) * this.ppm;
    ctx.save();
    ctx.fillStyle = '#020304';
    ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    draw(ctx, x, y, w, h);
    ctx.restore();
    return this;
  }
  // rotary with a tick ring; `kind` picks the proud part
  knob(u, v, { kind = 'knobIvory', label = '', ring = true, r = 0.016 } = {}) {
    const { ctx } = this;
    if (ring) {
      ctx.strokeStyle = 'rgba(233,229,220,0.75)';
      ctx.lineWidth = 1.2;
      const cx = this.X(u);
      const cy = this.Y(v);
      const r0 = r * this.ppm;
      for (let k = 0; k < 7; k++) {
        const a = ((-135 + k * 45) * Math.PI) / 180;
        ctx.beginPath();
        ctx.moveTo(cx + Math.sin(a) * r0, cy - Math.cos(a) * r0);
        ctx.lineTo(cx + Math.sin(a) * r0 * 1.22, cy - Math.cos(a) * r0 * 1.22);
        ctx.stroke();
      }
    }
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath();
    ctx.arc(this.X(u) + 2, this.Y(v) + 3, r * 0.8 * this.ppm, 0, Math.PI * 2);
    ctx.fill();
    if (label) this.label(u, v + r + 0.011, label, 0.0058);
    this.parts.push({ kind, u, v });
    return this;
  }
  // ivory paddle switch (leans up or down the panel)
  paddle(u, v, { label = '', lean = 0.38 } = {}) {
    const { ctx } = this;
    ctx.fillStyle = '#0d0e0f';
    ctx.beginPath();
    ctx.roundRect(this.X(u) - 7, this.Y(v) - 11, 14, 22, 4);
    ctx.fill();
    if (label) this.label(u, v + 0.021, label, 0.0058);
    this.parts.push({ kind: 'paddle', u, v, lean });
    return this;
  }
  toggle(u, v, { label = '', lean = 0.45 } = {}) {
    const { ctx } = this;
    ctx.fillStyle = '#9da2a6';
    ctx.beginPath();
    ctx.arc(this.X(u), this.Y(v), 5, 0, Math.PI * 2);
    ctx.fill();
    if (label) this.label(u, v + 0.014, label, 0.0055);
    this.parts.push({ kind: 'toggle', u, v, lean });
    return this;
  }
  guard(u, v, { label = '' } = {}) {
    if (label) this.label(u, v + 0.024, label, 0.0058);
    this.parts.push({ kind: 'guard', u, v });
    return this;
  }
  // block of small keys (keyboards / control heads)
  keys(u0, v0, cols, rows, { pitch = 0.0165, proud = true } = {}) {
    const { ctx } = this;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u = u0 + c * pitch;
        const v = v0 + r * pitch;
        const s = pitch * 0.78 * this.ppm;
        ctx.fillStyle = '#101112';
        ctx.fillRect(this.X(u) - s / 2, this.Y(v) - s / 2, s, s);
        ctx.fillStyle = 'rgba(233,229,220,0.8)';
        ctx.fillRect(this.X(u) - s * 0.2, this.Y(v) - 1, s * 0.4, 2);
        if (proud) this.parts.push({ kind: 'key', u, v });
      }
    }
    return this;
  }
  // Place the panel in the cockpit. `u` points to the reader's right, `v`
  // up the panel; the face normal is u × v.
  mount(parent, batch, center, uDir, vDir, { lit = 0.34, lift = 0.0015 } = {}) {
    const u = uDir.clone().normalize();
    const v = vDir.clone().normalize();
    const n = new THREE.Vector3().crossVectors(u, v).normalize();
    const tex = new THREE.CanvasTexture(this.canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.78,
      metalness: 0.06,
      emissive: 0xffffff,
      emissiveMap: tex,
      emissiveIntensity: lit,
    });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(this.w, this.h), mat);
    face.matrixAutoUpdate = false;
    const origin = center.clone().addScaledVector(n, lift);
    face.matrix.makeBasis(u, v, n).setPosition(origin);
    face.userData.noOcclude = true;
    parent.add(face);
    const m = new THREE.Matrix4();
    const lean = new THREE.Matrix4();
    const w = new THREE.Vector3().crossVectors(u, n);
    for (const p of this.parts) {
      const pos = origin
        .clone()
        .addScaledVector(u, p.u - this.w / 2)
        .addScaledVector(v, p.v - this.h / 2);
      m.makeBasis(u, n, w).setPosition(pos);
      if (p.lean) {
        lean.makeRotationX(-p.lean);
        m.multiply(lean);
      }
      batch.add(p.kind, m);
    }
    return face;
  }
}
