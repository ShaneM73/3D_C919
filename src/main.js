import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  SPECS,
  LIVERIES,
  CAMERA_PRESETS,
  HOTSPOTS,
  ABOUT_SOURCES,
  ENGINE_MODULES,
  CABIN_CONFIGS,
  DEFAULT_CABIN_CONFIG,
  INTERIOR_ZONES,
} from './data.js';
import { createAircraft, FLAP_DETENTS } from './aircraft.js';
import { createEngineLab } from './engine-lab.js';
import { createSimulator } from './sim.js';
import {
  createFloorTexture,
  createPadTexture,
  createCloudTexture,
  createSunTexture,
} from './textures.js';

// ---------------------------------------------------------------------------
// DOM shortcuts & constants
// ---------------------------------------------------------------------------

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const byId = (id) => document.getElementById(id);
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const prefersReduced = () =>
  typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const HOTSPOT_BY_ID = Object.fromEntries(HOTSPOTS.map((h) => [h.id, h]));
const LIVERY_BY_ID = Object.fromEntries(LIVERIES.map((l) => [l.id, l]));
const PRESET_BY_ID = Object.fromEntries(CAMERA_PRESETS.map((p) => [p.id, p]));
const ENGINE_BY_ID = Object.fromEntries(ENGINE_MODULES.map((m) => [m.id, m]));
const ZONE_BY_ID = Object.fromEntries(INTERIOR_ZONES.map((z) => [z.id, z]));
const CONFIG_BY_ID = Object.fromEntries(CABIN_CONFIGS.map((c) => [c.id, c]));

const VIEW_ICONS = {
  overview:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.8c.9 1.9 1.3 4.3 1.3 6.5L20 13.4V15l-6.7-2.2v4.5l2.2 1.8v1.3L12 19.3l-3.5 1.1v-1.3l2.2-1.8v-4.5L4 15v-1.6l6.7-4.1c0-2.2.4-4.6 1.3-6.5Z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" transform="rotate(36 12 12)"/></svg>',
  profile:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.8 13.2c2.3-.1 4.2-.4 6-.8l5-3.7h2.4l-1.3 3.6 3-.2 1.7-1.6h1.2l-.6 1.7 1.4 1.1-1.1 1.2-5.8.8-2.3 2.9h-1.9l.6-2.8-4 .5-3 1.7H2.9l1.2-2.2" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><circle cx="9.2" cy="12.7" r=".7" fill="currentColor"/></svg>',
  planform:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.5c.8 2 1.1 4.3 1.1 6.4l8 5.3v1.6l-8-2.3v4l2.3 1.8v1.2L12 19.4l-3.4 1.1v-1.2l2.3-1.8v-4l-8 2.3v-1.6l8-5.3c0-2.1.3-4.4 1.1-6.4Z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><circle cx="12" cy="15.3" r="1" fill="currentColor"/></svg>',
  nose:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.2 9V5h4M19.8 9V5h-4M4.2 15v4h4M19.8 15v4h-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 7.9c1 1.8 1.5 2.8 1.5 4s-.5 2.2-1.5 4c-1-1.8-1.5-2.8-1.5-4s.5-2.2 1.5-4Z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/></svg>',
  tail:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 19.2h15M8.2 19.2l2.3-5.3h4.1l2.9 5.3M11 13.9l1.5-8.4 2.5 8.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 15.8h10.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity=".5"/></svg>',
  low:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="15.7" r="4" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="15.7" r="1.2" fill="currentColor"/><path d="M12 11.7V4.5M12 8.1l4.2 2.8M12 8.1 7.8 10.9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  pilot:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.2 12.6 5.6 6.4h5.1l.6 6.2H3.2ZM20.8 12.6l-2.4-6.2h-5.1l-.6 6.2h8.1Z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><path d="M2.6 15.4h18.8M7 18.6h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
};

const EXPLODE_LABELS = [
  { key: 'radome', text: 'Radome', zh: '雷达罩', part: 'nose', pos: [18.25, 5.95, 0], align: 'left' },
  { key: 'empennage', text: 'Empennage', zh: '尾翼', part: 'empennage', pos: [-15.45, 11.6, 0.2] },
  { key: 'wingStarboard', text: 'Starboard wing', zh: '右机翼', part: 'wingStarboard', pos: [1.25, 4.95, 11.4] },
  { key: 'wingPort', text: 'Port wing', zh: '左机翼', part: 'wingPort', pos: [1.25, 4.95, 11.4] },
  { key: 'engineStarboard', text: 'LEAP-1C · Starboard', zh: '右发动机', part: 'engineStarboard', pos: [5.2, 1.65, 0.2] },
  { key: 'enginePort', text: 'LEAP-1C · Port', zh: '左发动机', part: 'enginePort', pos: [4.2, 1.65, 0.2] },
  { key: 'fairing', text: 'Wing-body fairing', zh: '翼身整流罩', part: 'fairing', pos: [0, 1.05, 0] },
  { key: 'cabin', text: 'Cabin & systems', zh: '客舱与系统', part: 'interior', pos: [-2.3, 5.95, 0] },
];

// ---------------------------------------------------------------------------
// State & scene handles
// ---------------------------------------------------------------------------

const state = {
  ready: false,
  livery: 'comac',
  mode: 'hangar',
  preset: 'overview',
  selectedPin: 'leap',
  featureId: 'leap',
  gearDown: true,
  enginesOn: true,
  autoRotate: false,
  flightMix: 0,
  gearTarget: 0,
  fanTarget: 2.2,
  powerTarget: 0.36,
  time: 0,
  reducedMotion: prefersReduced(),
  cameraTween: null,
  studioOpen: false,
  lastHotspotCheck: 0,
  userTouchedAutoRotate: false,
  inspect: 'exterior',
  explodeAmount: 0,
  engineLabOpen: false,
  engineModule: 'fan',
  engineLabExploded: true,
  engineLabPlaying: true,
  engineLabAirflow: true,
  preLabFeature: 'leap',
  preLabPreset: 'overview',
  preLabInspect: 'exterior',
  interiorZone: 'layout',
  controlsOpen: false,
  flaps: 0,
  speedbrake: false,
  stick: { roll: 0, pitch: 0 },
  rudder: 0,
  controlDemo: null,
  attitude: { roll: 0, pitch: 0, yaw: 0 },
  cabinConfig: DEFAULT_CABIN_CONFIG,
};

let renderer = null;
let scene = null;
let camera = null;
let controls = null;
let aircraft = null;
let floorGroup = null;
let cloudGroup = null;
let sunSprite = null;
let hemiLight = null;
let keyLight = null;
let fillLight = null;
let rimLight = null;
let anchors = {};
let hotspotEls = {};
let raycaster = null;
let lastFrameTime = 0;
let animationsStarted = false;
let lastPortraitMode = null;
let engineLab = null;
let engineHotspotEls = {};
let engineAnchorObjects = {};
let explodeLabelEls = [];
let explodeAnchors = [];
let lastExplodedLabelUpdate = 0;
let interiorHotspotEls = {};
let pendingInteriorZone = null;
let sim = null;

const STUDIO_FOG = new THREE.Color(0x091a24);
const SKY_FOG = new THREE.Color(0xd1eaf8);
const tmpAnchor = new THREE.Vector3();
const tmpDir = new THREE.Vector3();
const tmpProject = new THREE.Vector3();
let cloudItems = [];
const hotspotOccluded = {};

// ---------------------------------------------------------------------------
// Loader
// ---------------------------------------------------------------------------

async function setLoader(progress, status) {
  const pct = clamp(Math.round(progress), 0, 100);
  const bar = byId('loaderBar');
  const num = byId('loaderPct');
  const txt = byId('loaderStatus');
  if (bar) bar.style.width = `${pct}%`;
  if (num) num.textContent = String(pct).padStart(2, '0');
  if (txt && status) txt.textContent = status;
  await nextFrame();
}

function hideLoader() {
  const loader = byId('loader');
  if (!loader) return;
  loader.classList.add('is-done');
  window.setTimeout(() => {
    loader.setAttribute('aria-hidden', 'true');
    loader.style.display = 'none';
  }, 900);
}

function showFatalError(message) {
  const loader = byId('loader');
  if (!loader) return;
  loader.classList.add('has-error');
  byId('loaderStatus').textContent = 'UNABLE TO START 3D VIEW';
  byId('loaderPct').textContent = '!';
  byId('loaderBar').style.width = '100%';
  let detail = $('.loader-error', loader);
  if (!detail) {
    detail = document.createElement('p');
    detail.className = 'loader-error';
    $('.loader-inner', loader).appendChild(detail);
  }
  detail.textContent = message;
}

// ---------------------------------------------------------------------------
// Camera framing (wider lenses + pulled-back poses on portrait screens)
// ---------------------------------------------------------------------------

function getViewScale() {
  const aspect = window.innerWidth / Math.max(window.innerHeight, 1);
  if (aspect >= 0.86) return 1;
  return clamp(0.74 / Math.max(aspect, 0.3), 1, 1.75);
}

// true while the camera sits inside the flight deck
function inDeck() {
  return state.inspect === 'interior' && !state.engineLabOpen && ZONE_BY_ID[state.interiorZone]?.group === 'deck';
}

function getViewFov() {
  const aspect = window.innerWidth / Math.max(window.innerHeight, 1);
  // sitting in the flight deck needs a natural, wide human field of view
  if (inDeck()) {
    const z = ZONE_BY_ID[state.interiorZone];
    return aspect < 0.86 ? z.fovPortrait || 86 : z.fov || 70;
  }
  return aspect < 0.86 ? 40 : 32;
}

function adjustedPose(pos, target, extra = 1) {
  const t = new THREE.Vector3().fromArray(target);
  const p = new THREE.Vector3().fromArray(pos);
  const s = getViewScale() * extra;
  p.sub(t).multiplyScalar(s).add(t);
  return { pos: p, target: t };
}

function overviewPose() {
  const p = PRESET_BY_ID.overview;
  return adjustedPose(p.pos, p.target, 1);
}

function applyViewOffset() {
  if (!camera) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (w <= 760 || sim?.active) {
    camera.clearViewOffset();
    camera.updateProjectionMatrix();
    return;
  }
  const left = $('.left-rail')?.getBoundingClientRect();
  const studio = byId('studioPanel')?.getBoundingClientRect();
  const leftEdge = left ? left.right : 0;
  const studioVisible = w > 1120 && studio;
  const rightEdge = studioVisible ? studio.left : w - 24;
  const freeCenter = (leftEdge + rightEdge) / 2;
  const shift = clamp(freeCenter - w / 2, 0, 92);
  // Offset the projection window to the left so the aircraft sits in the
  // open canvas between the editorial rail and the studio panel.
  camera.setViewOffset(w, h, -shift, 0, w, h);
  camera.updateProjectionMatrix();
}

// ---------------------------------------------------------------------------
// Static UI population
// ---------------------------------------------------------------------------

function populateUI() {
  byId('specGrid').innerHTML = SPECS.map(
    (s) =>
      `<div class="spec"><dt>${s.label}<span>${s.zh}</span></dt><dd><b>${s.value}</b><span>${s.unit}</span></dd></div>`
  ).join('');

  byId('viewDock').innerHTML = CAMERA_PRESETS.map(
    (p) => `
      <button class="view-btn${p.id === 'overview' ? ' is-active' : ''}" type="button" data-preset="${p.id}"
        aria-label="${p.label} view · ${p.zh}" aria-pressed="${p.id === 'overview'}" title="${p.label} · ${p.zh}  [${p.key}]">
        <span class="view-icon">${VIEW_ICONS[p.icon]}</span>
        <span class="view-label">${p.label}</span>
        <kbd>${p.key}</kbd>
      </button>`
  ).join('');

  byId('liveryList').innerHTML = LIVERIES.map(
    (l, i) => `
      <button class="livery-btn${i === 0 ? ' is-active' : ''}" type="button" role="radio"
        aria-checked="${i === 0}" tabindex="${i === 0 ? '0' : '-1'}" data-livery="${l.id}">
        <span class="livery-swatch" style="background:${l.swatch}" aria-hidden="true"><i></i></span>
        <span class="livery-copy"><b>${l.name}</b><small><span>${l.zh}</span> · ${l.note}</small></span>
        <span class="livery-tick" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="m6.5 12.3 3.5 3.5 7.5-8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </button>`
  ).join('');

  byId('featureDots').innerHTML = HOTSPOTS.map(
    (h) =>
      `<button class="feature-dot${h.id === 'leap' ? ' is-active' : ''}" type="button" data-hotspot="${h.id}"
         aria-label="${h.short} feature" title="${h.short}"></button>`
  ).join('');

  byId('sourceList').innerHTML = ABOUT_SOURCES.map(
    (s) =>
      `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer"><span>${s.label}</span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></a></li>`
  ).join('');

  const layer = byId('hotspots');
  layer.innerHTML = HOTSPOTS.map(
    (h) => `
      <button class="hotspot${h.id === 'leap' ? ' is-active' : ''}" type="button" data-hotspot="${h.id}"
        aria-label="${h.num} ${h.title} — focus feature" aria-pressed="${h.id === 'leap'}">
        <span class="hotspot-ring" aria-hidden="true"></span>
        <span class="hotspot-pin">${h.num}</span>
        <span class="hotspot-tag">${h.short}</span>
      </button>`
  ).join('');
  $$('.hotspot', layer).forEach((el) => {
    hotspotEls[el.dataset.hotspot] = el;
  });

  // ---- Engine Lab dock + floating module pins -----------------------------
  byId('engineDock').innerHTML = `
    <button class="engine-exit" id="engineExitBtn" type="button" aria-label="Close Engine Lab">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14.5 6.5-5.5 5.5 5.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>Exit lab</span>
    </button>
    <div class="engine-modules" role="group" aria-label="Engine modules">
      ${ENGINE_MODULES.map(
        (m) => `
          <button class="engine-module${m.id === 'fan' ? ' is-active' : ''}" type="button" data-engine-module="${m.id}"
            aria-label="${m.title} · ${m.zh}" aria-pressed="${m.id === 'fan'}">
            <span class="engine-module-num">${m.num}</span>
            <span class="engine-module-name">${m.short}</span>
          </button>`
      ).join('')}
    </div>
    <div class="engine-tools">
      <button class="engine-tool is-on" id="engineExplodeBtn" type="button" aria-pressed="true" title="Collapse / explode modules">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9h6V3M20 15h-6v6M4 15h6v6M20 9h-6V3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span>Explode</span>
      </button>
      <button class="engine-tool is-on" id="enginePlayBtn" type="button" aria-pressed="true" title="Play / pause mechanism">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 5.5v13M16 5.5v13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        <span>Pause</span>
      </button>
      <button class="engine-tool is-on" id="engineAirflowBtn" type="button" aria-pressed="true" title="Show / hide airflow">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 8.5h11.5c2 0 3.5-1.2 3.5-3M3 12h16.5M3 15.5h9.5c2 0 3.5 1.2 3.5 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        <span>Airflow</span>
      </button>
    </div>`;

  byId('engineHotspots').innerHTML = ENGINE_MODULES.map(
    (m) => `
      <button class="engine-hotspot${m.id === 'fan' ? ' is-active' : ''}" type="button" data-engine-module="${m.id}"
        aria-label="${m.title} module" aria-pressed="${m.id === 'fan'}">
        <span class="engine-hotspot-num">${m.num}</span>
        <span class="engine-hotspot-tag">${m.short}</span>
      </button>`
  ).join('');
  $$('.engine-hotspot').forEach((el) => {
    engineHotspotEls[el.dataset.engineModule] = el;
  });

  // ---- Interior dock + zone tags -------------------------------------------
  const zoneBtn = (z) => `
          <button class="engine-module interior-zone${z.id === 'layout' ? ' is-active' : ''}" type="button" data-interior-zone="${z.id}"
            aria-label="${z.title} · ${z.zh}" aria-pressed="${z.id === 'layout'}" title="${z.title} · ${z.zh}">
            <span class="engine-module-num">${z.num}</span>
            <span class="engine-module-name">${z.short}</span>
          </button>`;
  byId('interiorDock').innerHTML = `
    <button class="engine-exit" id="interiorExitBtn" type="button" aria-label="Leave the interior view">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14.5 6.5-5.5 5.5 5.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>Exterior</span>
    </button>
    <div class="engine-modules interior-group" role="group" aria-label="Cabin zones">
      <span class="interior-group-label">CABIN<br>客舱</span>
      ${INTERIOR_ZONES.filter((z) => z.group === 'cabin').map(zoneBtn).join('')}
    </div>
    <div class="engine-modules interior-group" role="group" aria-label="Flight deck zones">
      <span class="interior-group-label">DECK<br>驾驶舱</span>
      ${INTERIOR_ZONES.filter((z) => z.group === 'deck').map(zoneBtn).join('')}
    </div>
    <div class="engine-tools interior-configs" role="radiogroup" aria-label="Cabin layout (seats)">
      <span class="interior-group-label">SEATS<br>座位</span>
      ${CABIN_CONFIGS.map(
        (c) => `
        <button class="engine-tool cabin-config${c.id === DEFAULT_CABIN_CONFIG ? ' is-on' : ''}" type="button" role="radio"
          aria-checked="${c.id === DEFAULT_CABIN_CONFIG}" data-cabin-config="${c.id}" title="${c.name}">
          <b>${c.label}</b><span>${c.business ? '2-class' : '1-class'}</span>
        </button>`
      ).join('')}
    </div>`;

  // ---- Flight-controls dock ---------------------------------------------------
  byId('controlDock').innerHTML = `
    <button class="engine-exit" id="controlExitBtn" type="button" aria-label="Close the flight controls">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14.5 6.5-5.5 5.5 5.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>Views</span>
    </button>
    <div class="control-group" role="radiogroup" aria-label="Flap lever">
      <span class="interior-group-label">FLAPS<br>襟翼</span>
      ${FLAP_DETENTS.map(
        (d, i) => `
          <button class="engine-tool flap-btn${i === 0 ? ' is-on' : ''}" type="button" role="radio" aria-checked="${i === 0}"
            data-flaps="${i}" title="Flaps ${d.label} · ${d.flap}° flap, ${d.slat}° slat">
            <b>${d.label}</b><span>${d.flap}°</span>
          </button>`
      ).join('')}
    </div>
    <div class="control-group">
      <button class="engine-tool" id="speedbrakeBtn" type="button" aria-pressed="false" title="Speedbrakes / ground spoilers  [B]">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 16.5h18M6 16.5l3.2-7M11 16.5l3.2-7M16 16.5l3.2-7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        <span>Speedbrake</span>
      </button>
    </div>
    <div class="control-group">
      <span class="interior-group-label">STICK<br>侧杆</span>
      <div class="stick-pad" id="stickPad" role="slider" tabindex="0" aria-label="Side-stick: drag to roll and pitch"
        aria-valuetext="centred" title="Side-stick — drag, or hold W A S D"><i></i></div>
    </div>
    <div class="control-group">
      <label class="rudder-wrap" title="Rudder pedals — drag, or hold , and .">
        <input id="rudderInput" type="range" min="-100" max="100" value="0" step="1" aria-label="Rudder" />
        <span>Rudder · 方向舵</span>
      </label>
    </div>
    <div class="control-group">
      <button class="engine-tool" id="controlCheckBtn" type="button" aria-pressed="false" title="Run the full flight-controls check  [K]">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5L8 5.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
        <span>Control check</span>
      </button>
    </div>`;

  byId('interiorHotspots').innerHTML = INTERIOR_ZONES.map(
    (z) => `
      <button class="engine-hotspot interior-hotspot${z.id === 'layout' ? ' is-active' : ''}" type="button" data-interior-zone="${z.id}"
        aria-label="${z.title}" aria-pressed="${z.id === 'layout'}">
        <span class="engine-hotspot-num">${z.num}</span>
        <span class="engine-hotspot-tag">${z.short}</span>
      </button>`
  ).join('');
  $$('.interior-hotspot').forEach((el) => {
    interiorHotspotEls[el.dataset.interiorZone] = el;
  });

  byId('explodedLabels').innerHTML = EXPLODE_LABELS.map(
    (l) => `<div class="explode-label" data-explode-label="${l.key}"><i></i><b>${l.text}</b><span>${l.zh}</span></div>`
  ).join('');
  explodeLabelEls = $$('.explode-label');

  document.documentElement.style.setProperty('--livery-accent', LIVERY_BY_ID.comac.accent);
}

// ---------------------------------------------------------------------------
// Floor, sky and lighting
// ---------------------------------------------------------------------------

function buildFloor(anisotropy) {
  const group = new THREE.Group();
  group.name = 'studio-floor';

  const floorMat = new THREE.MeshStandardMaterial({
    map: createFloorTexture(anisotropy),
    color: 0xffffff,
    roughness: 0.4,
    metalness: 0.42,
    envMapIntensity: 0.55,
  });
  const floor = new THREE.Mesh(new THREE.CircleGeometry(116, 96), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.04;
  floor.receiveShadow = true;
  group.add(floor);

  const pedestalMat = new THREE.MeshStandardMaterial({
    color: 0x102631,
    roughness: 0.36,
    metalness: 0.62,
    envMapIntensity: 0.6,
  });
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(23.55, 24.12, 0.45, 96), pedestalMat);
  pedestal.position.y = -0.245;
  pedestal.receiveShadow = true;
  group.add(pedestal);

  const padMat = new THREE.MeshBasicMaterial({
    map: createPadTexture(anisotropy),
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    toneMapped: false,
  });
  const pad = new THREE.Mesh(new THREE.CircleGeometry(23.36, 96), padMat);
  pad.rotation.x = -Math.PI / 2;
  pad.position.y = -0.012;
  pad.renderOrder = 1;
  group.add(pad);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(23.86, 0.035, 8, 180),
    new THREE.MeshBasicMaterial({ color: 0x6adfd1, transparent: true, opacity: 0.58, toneMapped: false })
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -0.035;
  group.add(rim);

  const rimHalo = new THREE.Mesh(
    new THREE.TorusGeometry(24.3, 0.015, 6, 180),
    new THREE.MeshBasicMaterial({ color: 0x6adfd1, transparent: true, opacity: 0.22, toneMapped: false })
  );
  rimHalo.rotation.x = Math.PI / 2;
  rimHalo.position.y = -0.045;
  group.add(rimHalo);

  // A few tiny beacon studs set into the display ring
  const studMat = new THREE.MeshBasicMaterial({ color: 0x9df4e8, toneMapped: false });
  for (const a of [0.14, 0.36, 0.64, 0.86]) {
    const stud = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), studMat);
    stud.position.set(Math.cos(a * Math.PI * 2) * 23.86, -0.022, Math.sin(a * Math.PI * 2) * 23.86);
    group.add(stud);
  }
  return group;
}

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

function buildSky() {
  const group = new THREE.Group();
  group.name = 'flight-sky';

  const textures = [createCloudTexture(1), createCloudTexture(2), createCloudTexture(3)];
  const rng = mulberry32(9192026);
  const items = [];

  const addCloud = (ang, rad, y, size, opacity, speed, layer) => {
    const mat = new THREE.SpriteMaterial({
      map: textures[Math.floor(rng() * textures.length)],
      color: layer === 'high' ? (rng() > 0.45 ? 0xffffff : 0xf2f8ff) : 0xffffff,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      fog: false,
      toneMapped: false,
      rotation: (rng() - 0.5) * 0.22,
    });
    const sprite = new THREE.Sprite(mat);
    const x = Math.cos(ang) * rad;
    const z = Math.sin(ang) * rad;
    sprite.position.set(x, y, z);
    sprite.scale.set(size, size * 0.5, 1);
    sprite.renderOrder = layer === 'high' ? 0 : 1;
    sprite.visible = false;
    group.add(sprite);
    items.push({
      sprite,
      mat,
      baseX: x,
      baseY: y,
      baseSize: size,
      baseOpacity: opacity,
      speed,
      phase: rng() * Math.PI * 2,
      drift: 5 + rng() * 8,
    });
  };

  // low cloud plain drifting underneath the aircraft
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2 + (rng() - 0.5) * 0.45;
    addCloud(ang, lerp(28, 66, rng()), lerp(-11.5, -6.8, rng()), lerp(24, 39, rng()), lerp(0.48, 0.82, rng()), lerp(0.55, 1.2, rng()), 'low');
  }
  // distant banks around the horizon
  for (let i = 0; i < 18; i++) {
    const ang = (i / 18) * Math.PI * 2 + (rng() - 0.5) * 0.38;
    addCloud(ang, lerp(70, 116, rng()), lerp(-3.0, 9.8, rng()), lerp(31, 62, rng()), lerp(0.42, 0.78, rng()), lerp(0.5, 1.25, rng()), 'high');
  }
  cloudItems = items;

  const sunMat = new THREE.SpriteMaterial({
    map: createSunTexture(),
    color: 0xffe9c9,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    fog: false,
    toneMapped: false,
  });
  sunSprite = new THREE.Sprite(sunMat);
  sunSprite.position.set(-43, 26, -92);
  sunSprite.scale.set(95, 95, 1);
  sunSprite.renderOrder = -5;
  sunSprite.visible = false;
  group.add(sunSprite);

  return group;
}

function setupLights() {
  hemiLight = new THREE.HemisphereLight(0xb9e3ff, 0x0b171f, 0.64);
  scene.add(hemiLight);

  keyLight = new THREE.DirectionalLight(0xfff3e4, 2.05);
  keyLight.position.set(23, 30, 20);
  keyLight.target.position.set(0, 3.2, 0);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.left = -25;
  keyLight.shadow.camera.right = 25;
  keyLight.shadow.camera.top = 25;
  keyLight.shadow.camera.bottom = -25;
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 90;
  keyLight.shadow.bias = -0.00035;
  keyLight.shadow.normalBias = 0.035;
  scene.add(keyLight, keyLight.target);

  fillLight = new THREE.DirectionalLight(0x68c4ff, 0.86);
  fillLight.position.set(-24, 10, -18);
  scene.add(fillLight);

  rimLight = new THREE.DirectionalLight(0xffbe7f, 1.24);
  rimLight.position.set(-16, 13, 24);
  scene.add(rimLight);
}

// ---------------------------------------------------------------------------
// Scene initialisation
// ---------------------------------------------------------------------------

async function initScene() {
  const canvas = byId('scene');
  const w = window.innerWidth;
  const h = window.innerHeight;

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      failIfMajorPerformanceCaveat: false,
    });
  } catch (err) {
    showFatalError('WebGL 2 could not be started in this browser. Enable hardware acceleration or try a current Chrome, Edge, Firefox or Safari.');
    throw err;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.localClippingEnabled = true;

  scene = new THREE.Scene();
  scene.background = null;
  scene.fog = new THREE.Fog(STUDIO_FOG.clone(), 95, 230);
  scene.environmentIntensity = 0.7;

  camera = new THREE.PerspectiveCamera(getViewFov(), w / h, 0.1, 900);
  applyViewOffset();
  lastPortraitMode = getViewScale() > 1;
  const startPose = overviewPose();
  camera.position.copy(startPose.pos);
  camera.lookAt(startPose.target);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new RoomEnvironment();
  const envRT = pmrem.fromScene(envScene, 0.04);
  scene.environment = envRT.texture;
  envScene.dispose?.();
  pmrem.dispose();

  setupLights();

  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  floorGroup = buildFloor(maxAniso);
  scene.add(floorGroup);
  cloudGroup = buildSky();
  scene.add(cloudGroup);

  await setLoader(26, 'LOFTING FUSELAGE & AEROFOILS');
  aircraft = createAircraft({ anisotropy: maxAniso });
  aircraft.root.position.y = 0;
  scene.add(aircraft.root);

  // Engine Lab demonstration model
  engineLab = createEngineLab();
  scene.add(engineLab.root);
  engineAnchorObjects = {};
  for (const [id, mod] of engineLab.modules) engineAnchorObjects[id] = mod.anchor;

  // anchors for the exploded-view callout labels
  const parts = aircraft.parts;
  const labelParents = {
    nose: parts.nosePart,
    empennage: parts.empennage,
    wingPort: parts.wings.port,
    wingStarboard: parts.wings.starboard,
    engineStarboard: parts.engines.parts[0],
    enginePort: parts.engines.parts[1],
    fairing: parts.fairing,
    interior: parts.interior,
  };
  explodeAnchors = EXPLODE_LABELS.map((label, i) => {
    const anchor = new THREE.Object3D();
    anchor.position.fromArray(label.pos);
    labelParents[label.part].add(anchor);
    return { anchor, el: explodeLabelEls[i], align: label.align || 'center' };
  });

  // anchors follow the aircraft root so the pins bob with it in flight
  anchors = {};
  for (const h of HOTSPOTS) {
    const anchor = new THREE.Object3D();
    anchor.position.fromArray(h.anchor);
    aircraft.root.add(anchor);
    anchors[h.id] = anchor;
  }

  raycaster = new THREE.Raycaster();
  raycaster.params.Line.threshold = 0.05;
  raycaster.camera = camera;

  controls = new OrbitControls(camera, canvas);
  controls.target.copy(startPose.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.rotateSpeed = 0.55;
  controls.zoomSpeed = 0.85;
  controls.panSpeed = 0.7;
  controls.screenSpacePanning = false;
  controls.zoomToCursor = true;
  controls.minDistance = 8.5;
  controls.maxDistance = 118;
  controls.minPolarAngle = 0.0005;
  controls.maxPolarAngle = Math.PI * 0.492;
  controls.maxDistance = getViewScale() > 1 ? 280 : 118;
  controls.autoRotateSpeed = 0.5;
  controls.autoRotate = false;
  controls.update();
  controls.saveState();

  // flight simulator (builds its world the first time it is started)
  sim = createSimulator({
    scene,
    camera,
    controls,
    aircraft,
    state,
    heldKeys,
    anisotropy: maxAniso,
    flyCamera,
    setStick,
    setRudder,
    setInteriorZone,
    setInspectMode,
    applyTargets,
    applyViewOffset,
    syncUI: syncControlsUI,
    prepare() {
      if (state.engineLabOpen) leaveEngineLab();
      if (state.inspect !== 'exterior') setInspectMode('exterior');
      state.controlsOpen = false;
      stopControlCheck();
      setAutoRotate(false);
      setMode('flight', { instant: true });
    },
    restore() {
      if (state.inspect !== 'exterior') setInspectMode('exterior');
      setInteriorControls(false);
      controls.maxDistance = getViewScale() > 1 ? 280 : 118;
      setMode('hangar', { instant: true });
      applyViewOffset();
      setActivePreset('overview');
      flyCamera(PRESET_BY_ID.overview.pos, PRESET_BY_ID.overview.target, 1.2, 1);
      syncControlsUI();
    },
  });

  controls.addEventListener('start', () => {
    if (state.cameraTween) state.cameraTween = null;
    if (!state.autoRotate) state.userTouchedAutoRotate = true;
    setActivePreset(null);
  });

  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    lastFrameTime = performance.now();
  });
  if (typeof window.matchMedia === 'function') {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      state.reducedMotion = mq.matches;
    };
    mq.addEventListener?.('change', apply);
  }
}

function onResize() {
  if (!renderer || !camera) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const wasPortrait = lastPortraitMode;
  camera.aspect = w / h;
  camera.fov = getViewFov();
  applyViewOffset();
  if (controls) controls.maxDistance = getViewScale() > 1 ? 280 : 118;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 800 ? 1.65 : 2));
  renderer.setSize(w, h, false);
  lastPortraitMode = getViewScale() > 1;
  if (state.ready && wasPortrait !== null && wasPortrait !== lastPortraitMode) {
    if (state.engineLabOpen) setEngineModule(state.engineModule, { focus: true });
    else if (state.selectedPin) selectHotspot(state.selectedPin, { focus: true });
    else if (state.preset) setPreset(state.preset);
  }
}

// ---------------------------------------------------------------------------
// State transitions
// ---------------------------------------------------------------------------

function applyTargets() {
  if (!state) return;
  const flying = state.mode === 'flight';
  // in the simulator the pilot works the gear lever; otherwise flight means gear up
  state.gearTarget = flying && !sim?.active ? 1 : state.gearDown ? 0 : 1;
  // 11.8 rad/s avoids the 18-blade stroboscopic alias that 21 rad/s produced
  // at 60 fps (one blade pitch per frame made the fan look stationary).
  state.fanTarget = flying || state.enginesOn ? (flying ? 11.8 : 2.2) : 0;
  state.powerTarget = flying || state.enginesOn ? (flying ? 1 : 0.38) : 0.12;
  if (controls) {
    controls.autoRotate = state.autoRotate;
    controls.autoRotateSpeed = state.reducedMotion ? 0.22 : 0.5;
    controls.maxPolarAngle = flying ? Math.PI * 0.88 : Math.PI * 0.492;
  }
}

function setActivePreset(id) {
  state.preset = id;
  document.body.classList.toggle('has-focus', id !== 'overview');
  $$('.view-btn').forEach((btn) => {
    const active = btn.dataset.preset === id;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function updateHotspotButtons() {
  Object.entries(hotspotEls).forEach(([id, el]) => {
    const active = id === state.selectedPin;
    el.classList.toggle('is-active', active);
    el.setAttribute('aria-pressed', String(active));
  });
  $$('.feature-dot').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.hotspot === state.featureId);
  });
}

function pulseFeatureCard() {
  const card = byId('featureCard');
  card.classList.remove('is-swapping');
  // force restart of the micro transition
  void card.offsetWidth;
  card.classList.add('is-swapping');
}

function renderFeature(id) {
  const h = HOTSPOT_BY_ID[id];
  if (!h) return;
  state.featureId = id;
  byId('featureKicker').textContent = h.kicker;
  byId('featureNum').textContent = h.num;
  byId('featureTotal').textContent = '06';
  byId('featureTitle').textContent = h.title;
  byId('featureZh').textContent = h.zh;
  byId('featureBody').textContent = h.body;
  byId('featureFacts').innerHTML = h.facts.map((f) => `<li>${f}</li>`).join('');
  pulseFeatureCard();
  updateHotspotButtons();
}

function renderEngineModule(id) {
  const mod = ENGINE_BY_ID[id];
  if (!mod) return;
  state.engineModule = id;
  const index = ENGINE_MODULES.findIndex((m) => m.id === id) + 1;
  byId('featureKicker').textContent = `LEAP-1C · MODULE ${mod.num} / 07 · ENGINE LAB`;
  byId('featureNum').textContent = mod.num;
  byId('featureTotal').textContent = '07';
  byId('featureTitle').textContent = mod.title;
  byId('featureZh').textContent = mod.zh;
  byId('featureBody').textContent = mod.body;
  byId('featureFacts').innerHTML = mod.facts.map((f) => `<li>${f}</li>`).join('');
  pulseFeatureCard();
  syncInspectionUI();
}

function nextEngineModule(direction) {
  const idx = ENGINE_MODULES.findIndex((m) => m.id === state.engineModule);
  const next = ENGINE_MODULES[(idx + direction + ENGINE_MODULES.length) % ENGINE_MODULES.length];
  setEngineModule(next.id, { focus: true });
}

function setLivery(id) {
  if (!LIVERY_BY_ID[id]) return;
  state.livery = id;
  aircraft?.setLivery(id);
  document.documentElement.style.setProperty('--livery-accent', LIVERY_BY_ID[id].accent);
  $$('.livery-btn').forEach((btn) => {
    const active = btn.dataset.livery === id;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-checked', String(active));
    btn.tabIndex = active ? 0 : -1;
  });
  const stage = byId('stage');
  stage.classList.remove('is-repainted');
  void stage.offsetWidth;
  stage.classList.add('is-repainted');
  window.setTimeout(() => stage.classList.remove('is-repainted'), 800);
}

function setGearDown(value) {
  if (state.mode === 'flight' && !sim?.active) {
    syncControlsUI();
    return;
  }
  state.gearDown = Boolean(value);
  applyTargets();
  syncControlsUI();
}

function setEnginesOn(value) {
  if (state.mode === 'flight') {
    syncControlsUI();
    return;
  }
  state.enginesOn = Boolean(value);
  applyTargets();
  syncControlsUI();
}

function setAutoRotate(value) {
  state.autoRotate = Boolean(value);
  state.userTouchedAutoRotate = true;
  applyTargets();
  syncControlsUI();
}

// ---------------------------------------------------------------------------
// Technical inspection: X-ray, exploded, cutaway & the LEAP-1C Engine Lab
// ---------------------------------------------------------------------------

const ENGINE_FOCUS = {
  fan: [4.6, 2.8, 9.2],
  booster: [3.2, 1.9, 6.0],
  hpc: [3.4, 2.0, 6.3],
  combustor: [3.0, 1.8, 5.6],
  hpt: [3.0, 1.8, 5.6],
  lpt: [3.6, 2.1, 6.6],
  exhaust: [-4.2, 2.4, 8.0],
};
const EXPLODED_VIEW = {
  pos: [61.5, 20.6, 60.4],
  target: [0.0, 4.5, 0.0],
};
const ENGINE_LAB_OVERVIEW = {
  pos: [11.6, 11.6, 24.5],
  target: [0.85, 7.05, 0.0],
};

function syncInspectionUI() {
  if (!byId('inspectGrid')) return;
  const lab = state.engineLabOpen;
  const ins = state.inspect;
  const inside = !lab && ins === 'interior';
  $$('.inspect-btn').forEach((btn) => {
    const id = btn.dataset.inspect;
    const active = lab ? id === 'engine' : id === ins;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  document.body.classList.toggle('is-engine-lab', lab);
  document.body.classList.toggle('inspect-xray', !lab && ins === 'xray');
  document.body.classList.toggle('inspect-exploded', !lab && ins === 'exploded');
  document.body.classList.toggle('inspect-cutaway', !lab && ins === 'cutaway');
  document.body.classList.toggle('is-interior', inside);
  const ctlDock = state.controlsOpen && !lab && !inside;
  document.body.classList.toggle('is-controls', ctlDock);
  byId('viewDock').hidden = lab || inside || ctlDock;
  byId('engineDock').hidden = !lab;
  byId('interiorDock').hidden = !inside;
  byId('controlDock').hidden = !ctlDock;
  $$('[data-interior-zone]').forEach((btn) => {
    const active = btn.dataset.interiorZone === state.interiorZone;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  $$('.cabin-config').forEach((btn) => {
    const active = btn.dataset.cabinConfig === state.cabinConfig;
    btn.classList.toggle('is-on', active);
    btn.setAttribute('aria-checked', String(active));
  });

  $$('.engine-module').forEach((btn) => {
    const active = btn.dataset.engineModule === state.engineModule;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  $$('.engine-hotspot').forEach((btn) => {
    const active = btn.dataset.engineModule === state.engineModule;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const eBtn = byId('engineExplodeBtn');
  if (eBtn) {
    eBtn.classList.toggle('is-on', state.engineLabExploded);
    eBtn.setAttribute('aria-pressed', String(state.engineLabExploded));
    eBtn.title = state.engineLabExploded ? 'Collapse the engine modules' : 'Explode the engine modules';
  }
  const pBtn = byId('enginePlayBtn');
  if (pBtn) {
    pBtn.classList.toggle('is-on', state.engineLabPlaying);
    pBtn.setAttribute('aria-pressed', String(state.engineLabPlaying));
    pBtn.querySelector('span').textContent = state.engineLabPlaying ? 'Pause' : 'Play';
  }
  const aBtn = byId('engineAirflowBtn');
  if (aBtn) {
    aBtn.classList.toggle('is-on', state.engineLabAirflow);
    aBtn.setAttribute('aria-pressed', String(state.engineLabAirflow));
  }

  let badgeText = '';
  if (lab) badgeText = 'LEAP-1C ENGINE LAB · LIVE MECHANISM';
  else if (ins === 'xray') badgeText = 'X-RAY · SEE THROUGH THE AIRFRAME';
  else if (ins === 'exploded') badgeText = 'EXPLODED VIEW · SEPARABLE COMPONENTS';
  else if (ins === 'cutaway') badgeText = 'CUTAWAY · CABIN, FLIGHT DECK & STRUCTURE';
  else if (ins === 'interior')
    badgeText =
      ZONE_BY_ID[state.interiorZone]?.group === 'deck'
        ? 'INTERIOR · FLIGHT DECK · 驾驶舱'
        : `INTERIOR · CABIN · ${aircraft?.getCabinInfo().seatCount ?? ''} SEATS`;
  const badge = byId('inspectBadge');
  if (badge) {
    badge.hidden = !badgeText;
    if (badgeText) byId('inspectBadgeText').textContent = badgeText;
  }
}

function setInspectMode(mode) {
  if (!aircraft) return;
  if (mode === 'engine') {
    openEngineLab();
    return;
  }
  if (!['exterior', 'xray', 'exploded', 'cutaway', 'interior'].includes(mode)) return;
  const wasInterior = state.inspect === 'interior' && !state.engineLabOpen;
  const wasLab = state.engineLabOpen;
  const cameFromExploded = state.inspect === 'exploded' && !wasLab;
  if (wasLab) closeEngineLab({ restoreCamera: false });
  const staysInDeck =
    mode === 'interior' && ZONE_BY_ID[pendingInteriorZone || (wasInterior ? state.interiorZone : 'layout')]?.group === 'deck';
  if (mode !== 'exterior' && state.mode === 'flight' && !staysInDeck) setMode('hangar');
  state.inspect = mode;
  state.exploded = mode === 'exploded';
  state.selectedPin = mode === 'exterior' ? state.featureId : null;
  aircraft.setInspectMode(mode);
  if (wasLab) {
    renderFeature(state.preLabFeature || 'leap');
    if (mode === 'exterior') state.selectedPin = state.preLabFeature || 'leap';
    setActivePreset('overview');
    flyCamera(PRESET_BY_ID.overview.pos, PRESET_BY_ID.overview.target, 1.2, 1);
  }
  if (mode === 'exploded') {
    setActivePreset(null);
    flyCamera(EXPLODED_VIEW.pos, EXPLODED_VIEW.target, 1.25, 1);
  }
  if (mode === 'exterior' && cameFromExploded) {
    setActivePreset('overview');
    flyCamera(PRESET_BY_ID.overview.pos, PRESET_BY_ID.overview.target, 1.25, 1);
  }
  if (mode === 'interior') {
    setInteriorControls(true);
    setActivePreset(null);
    const startZone = wasInterior ? state.interiorZone : pendingInteriorZone || 'layout';
    pendingInteriorZone = null;
    setInteriorZone(startZone, { focus: true });
  } else if (wasInterior) {
    setInteriorControls(false);
    renderFeature(state.featureId || 'leap');
    if (mode !== 'exploded') {
      setActivePreset('overview');
      flyCamera(PRESET_BY_ID.overview.pos, PRESET_BY_ID.overview.target, 1.25, 1);
    }
  }
  setStudioOpen(window.innerWidth <= 1120 ? false : state.studioOpen);
  syncInspectionUI();
  syncControlsUI();
  updateHotspotButtons();
}

function openEngineLab() {
  if (!engineLab || state.engineLabOpen) return;
  state.preLabFeature = state.featureId || 'leap';
  state.preLabPreset = state.preset;
  state.preLabInspect = state.inspect === 'engine' || state.inspect === 'interior' ? 'exterior' : state.inspect;
  if (state.inspect === 'interior') {
    setInteriorControls(false);
    renderFeature(state.featureId || 'leap');
    state.preLabFeature = state.featureId || 'leap';
  }
  if (state.mode === 'flight') setMode('hangar');
  state.engineLabOpen = true;
  state.inspect = 'engine';
  state.exploded = false;
  state.selectedPin = null;
  state.engineModule = 'fan';
  state.engineLabExploded = true;
  state.engineLabPlaying = true;
  state.engineLabAirflow = true;

  aircraft.setInspectMode('engine');
  aircraft.setExplode(0);
  state.explodeAmount = 0;
  engineLab.selectModule('fan');
  engineLab.setExploded(true);
  engineLab.setPlaying(true);
  engineLab.setAirflow(true);
  engineLab.root.visible = true;
  if (floorGroup) {
    floorGroup.visible = true;
    floorGroup.position.y = 0;
  }
  setActivePreset(null);
  renderEngineModule('fan');
  updateHotspotButtons();
  syncInspectionUI();
  syncControlsUI();
  if (window.innerWidth <= 1120) setStudioOpen(false);
  flyCamera(ENGINE_LAB_OVERVIEW.pos, ENGINE_LAB_OVERVIEW.target, 1.35, 1);
}

function closeEngineLab({ restoreCamera = true } = {}) {
  if (!state.engineLabOpen) return;
  state.engineLabOpen = false;
  if (engineLab) engineLab.root.visible = false;
  document.body.classList.remove('is-engine-lab');
  byId('engineDock').hidden = true;
  byId('viewDock').hidden = false;
  if (!restoreCamera) return;

  const ins = state.preLabInspect === 'engine' ? 'exterior' : state.preLabInspect;
  state.inspect = ins;
  state.exploded = ins === 'exploded';
  state.selectedPin = null;
  aircraft.setInspectMode(ins);
  if (ins === 'exterior') aircraft.setExplode(0);
  if (ins === 'exterior') state.explodeAmount = 0;
  renderFeature(state.preLabFeature || 'leap');
  setActivePreset(state.preLabPreset);
  if (state.preLabPreset) setPreset(state.preLabPreset);
  else if (ins === 'exterior' && state.preLabFeature) {
    selectHotspot(state.preLabFeature, { focus: true });
  } else if (ins === 'exploded') {
    setActivePreset(null);
    flyCamera(EXPLODED_VIEW.pos, EXPLODED_VIEW.target, 1.25, 1);
  } else {
    flyCamera(PRESET_BY_ID.overview.pos, PRESET_BY_ID.overview.target, 1.2, 1);
    setActivePreset('overview');
  }
  syncInspectionUI();
  syncControlsUI();
}

function leaveEngineLab() {
  if (!state.engineLabOpen) return false;
  closeEngineLab({ restoreCamera: false });
  state.inspect = 'exterior';
  state.exploded = false;
  state.explodeAmount = 0;
  state.selectedPin = null;
  aircraft.setInspectMode('exterior');
  aircraft.setExplode(0);
  syncInspectionUI();
  return true;
}

function setEngineModule(id, { focus = true } = {}) {
  if (!state.engineLabOpen || !engineLab || !ENGINE_BY_ID[id]) return;
  engineLab.selectModule(id);
  renderEngineModule(id);
  if (focus) {
    engineLab.root.updateMatrixWorld(true);
    const mod = engineLab.modules.get(id);
    const center = new THREE.Vector3();
    mod.group.getWorldPosition(center);
    const off = ENGINE_FOCUS[id] || ENGINE_FOCUS.hpc;
    flyCamera(
      [center.x + off[0], center.y + off[1], center.z + off[2]],
      center.toArray(),
      0.95,
      1
    );
    setActivePreset(null);
  }
}

function toggleEngineExploded(value = !state.engineLabExploded) {
  if (!state.engineLabOpen || !engineLab) return;
  state.engineLabExploded = Boolean(value);
  engineLab.setExploded(state.engineLabExploded);
  syncInspectionUI();
}

function toggleEnginePlaying(value = !state.engineLabPlaying) {
  if (!state.engineLabOpen || !engineLab) return;
  state.engineLabPlaying = Boolean(value);
  engineLab.setPlaying(state.engineLabPlaying);
  syncInspectionUI();
}

function toggleEngineAirflow(value = !state.engineLabAirflow) {
  if (!state.engineLabOpen || !engineLab) return;
  state.engineLabAirflow = Boolean(value);
  engineLab.setAirflow(state.engineLabAirflow);
  syncInspectionUI();
}

// ---------------------------------------------------------------------------
// Flight controls: flap lever, speedbrake, stick, rudder and the control check
// ---------------------------------------------------------------------------

// a rear three-quarter view that shows the whole trailing edge and the tail
const CONTROLS_VIEW = { pos: [-33.5, 16.6, 15.6], target: [-1, 3.6, 7.5] };
const heldKeys = new Set();

// the pre-flight "flight controls check", as [time s, change]
const CONTROL_CHECK = [
  [0.0, { roll: -1 }],
  [1.3, { roll: 1 }],
  [2.6, { roll: 0 }],
  [3.2, { pitch: 1 }],
  [4.5, { pitch: -1 }],
  [5.8, { pitch: 0 }],
  [6.4, { yaw: -1 }],
  [7.7, { yaw: 1 }],
  [9.0, { yaw: 0 }],
  [9.4, { flaps: 4 }],
  [12.0, { speedbrake: 1 }],
  [15.4, { speedbrake: 0 }],
  [16.6, { flaps: 0 }],
  [22.2, {}],
];

function renderControlsCard() {
  byId('featureKicker').textContent = 'FLIGHT CONTROLS · 飞行操纵';
  byId('featureNum').textContent = 'FBW';
  byId('featureTotal').textContent = '电传';
  byId('featureTitle').textContent = 'Fly-by-wire control surfaces';
  byId('featureZh').textContent = '电传飞控操纵面';
  byId('featureBody').textContent =
    'Each wing carries two Fowler flaps, five slats, five spoiler panels and an aileron; the tail has two elevators and the rudder. Move the flap lever, speedbrake, stick and rudder in the dock below, or run the control check. In flight the aircraft answers the surfaces.';
  byId('featureFacts').innerHTML = ['W A S D · stick', '[ ] flaps · B brake', 'K · control check']
    .map((f) => `<li>${f}</li>`)
    .join('');
  pulseFeatureCard();
}

function setControlsOpen(open, { focus = true } = {}) {
  const outside = state.inspect !== 'interior' && !state.engineLabOpen;
  state.controlsOpen = Boolean(open);
  if (state.controlsOpen && outside) {
    renderControlsCard();
    if (focus) {
      setActivePreset(null);
      flyCamera(CONTROLS_VIEW.pos, CONTROLS_VIEW.target, 1.3, 1);
    }
  }
  if (!state.controlsOpen) {
    stopControlCheck();
    if (outside) renderFeature(state.featureId || 'leap');
  }
  syncControlsUI();
}

function setFlaps(detent) {
  state.flaps = Math.max(0, Math.min(FLAP_DETENTS.length - 1, Math.round(detent)));
  syncFlightControlsUI();
}

function setSpeedbrake(on) {
  state.speedbrake = Boolean(on);
  syncFlightControlsUI();
}

function setStick(roll, pitch) {
  state.stick.roll = clamp(roll, -1, 1);
  state.stick.pitch = clamp(pitch, -1, 1);
}

function setRudder(v) {
  state.rudder = clamp(v, -1, 1);
}

function startControlCheck() {
  if (!aircraft) return;
  state.controlDemo = { t: 0, step: 0, values: { roll: 0, pitch: 0, yaw: 0, flaps: state.flaps, speedbrake: 0 } };
  if (!state.controlsOpen) setControlsOpen(true);
  else if (state.inspect !== 'interior' && !state.engineLabOpen) flyCamera(CONTROLS_VIEW.pos, CONTROLS_VIEW.target, 1.3, 1);
  syncFlightControlsUI();
}

function stopControlCheck() {
  if (!state.controlDemo) return;
  state.controlDemo = null;
  syncFlightControlsUI();
}

function syncFlightControlsUI() {
  if (!byId('controlCheckBtn')) return;
  const demo = state.controlDemo;
  const flaps = demo ? demo.values.flaps : state.flaps;
  const brake = demo ? demo.values.speedbrake > 0 : state.speedbrake;
  $$('.flap-btn').forEach((btn) => {
    const on = Number(btn.dataset.flaps) === flaps;
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-checked', String(on));
  });
  const sb = byId('speedbrakeBtn');
  sb.classList.toggle('is-on', brake);
  sb.setAttribute('aria-pressed', String(brake));
  const cc = byId('controlCheckBtn');
  cc.classList.toggle('is-on', Boolean(demo));
  cc.setAttribute('aria-pressed', String(Boolean(demo)));
  cc.querySelector('span').textContent = demo ? 'Checking…' : 'Control check';
  byId('toggleControls').checked = state.controlsOpen;
  byId('controlsState').textContent = demo
    ? 'Control check running'
    : `Flaps ${FLAP_DETENTS[flaps].label}${brake ? ' · speedbrakes out' : ''}`;
}

// called every frame: merge the dock, the keyboard and the demo into one command
function updateFlightControls(dt) {
  let roll = state.stick.roll;
  let pitch = state.stick.pitch;
  let yaw = state.rudder;
  let flaps = state.flaps;
  let speedbrake = state.speedbrake ? 1 : 0;
  if (heldKeys.has('a')) roll -= 1;
  if (heldKeys.has('d')) roll += 1;
  if (heldKeys.has('s')) pitch += 1;
  if (heldKeys.has('w')) pitch -= 1;
  if (heldKeys.has(',')) yaw -= 1;
  if (heldKeys.has('.')) yaw += 1;

  const demo = state.controlDemo;
  if (demo) {
    demo.t += dt;
    while (demo.step < CONTROL_CHECK.length && CONTROL_CHECK[demo.step][0] <= demo.t) {
      Object.assign(demo.values, CONTROL_CHECK[demo.step][1]);
      demo.step += 1;
      syncFlightControlsUI();
    }
    if (demo.step >= CONTROL_CHECK.length) {
      stopControlCheck();
    } else {
      ({ roll, pitch, yaw, flaps, speedbrake } = demo.values);
    }
  }
  roll = clamp(roll, -1, 1);
  pitch = clamp(pitch, -1, 1);
  yaw = clamp(yaw, -1, 1);
  aircraft.setControls({ flaps, speedbrake, roll, pitch, yaw });

  // show the commanded stick on the pad
  const knob = byId('stickPad')?.firstElementChild;
  if (knob) knob.style.transform = `translate(${(roll * 16).toFixed(1)}px, ${(pitch * 16).toFixed(1)}px)`;
  const rud = byId('rudderInput');
  if (rud && document.activeElement !== rud) rud.value = String(Math.round(yaw * 100));

  // in the air the aircraft answers the surfaces: bank, pitch and yaw follow
  const k = 1 - Math.exp(-dt * 1.7);
  const act = aircraft.getControls().actual;
  state.attitude.roll += (act.roll * 0.4 - state.attitude.roll) * k;
  state.attitude.pitch += (act.pitch * 0.13 - state.attitude.pitch) * k;
  state.attitude.yaw += (-act.yaw * 0.11 - state.attitude.yaw) * k;
}

// ---------------------------------------------------------------------------
// Interior: cabin layouts and flight deck
// ---------------------------------------------------------------------------

function setInteriorControls(on) {
  if (!controls) return;
  if (on) {
    controls.minDistance = 0.15;
    controls.maxPolarAngle = Math.PI * 0.98;
  } else {
    controls.minDistance = 8.5;
    controls.maxPolarAngle = Math.PI * 0.492;
  }
}

function layoutCopy() {
  const cfg = CONFIG_BY_ID[state.cabinConfig];
  const info = aircraft ? aircraft.getCabinInfo() : { seatCount: 0 };
  const j = cfg.business;
  const y = cfg.economy;
  const jSeats = j ? j.rows * 4 : 0;
  const ySeats = y.rows * 6;
  const body =
    `COMAC offers the C919 with 158 to 192 seats in one single aisle. Shown: ${cfg.name} — ` +
    (j
      ? `${jSeats} business seats 2-2 at ${j.pitch} in pitch and ${ySeats} economy seats 3-3 at ${y.pitch} in. `
      : `${ySeats} economy seats 3-3 at ${y.pitch} in pitch. `) +
    'Forward and aft galleys, three lavatories, four doors and four overwing exits complete the cabin. Switch layouts with the seat buttons below.';
  const facts = [`${info.seatCount} seats`];
  if (j) facts.push(`${jSeats} J @ ${j.pitch} in`);
  facts.push(`${ySeats} Y @ ${y.pitch} in`);
  return { body, facts };
}

function renderInteriorZone(id) {
  const z = ZONE_BY_ID[id];
  if (!z) return;
  const idx = INTERIOR_ZONES.findIndex((q) => q.id === id) + 1;
  const copy = id === 'layout' ? layoutCopy() : { body: z.body, facts: z.facts };
  byId('featureKicker').textContent = `INTERIOR · ${z.kicker}`;
  byId('featureNum').textContent = String(idx).padStart(2, '0');
  byId('featureTotal').textContent = String(INTERIOR_ZONES.length).padStart(2, '0');
  byId('featureTitle').textContent = z.title;
  byId('featureZh').textContent = z.zh;
  byId('featureBody').textContent = copy.body;
  byId('featureFacts').innerHTML = copy.facts.map((f) => `<li>${f}</li>`).join('');
  pulseFeatureCard();
}

function setInteriorZone(id, { focus = true } = {}) {
  const z = ZONE_BY_ID[id];
  if (!z || !aircraft) return;
  if (state.inspect !== 'interior') {
    state.interiorZone = id;
    pendingInteriorZone = id;
    setInspectMode('interior');
    return;
  }
  state.interiorZone = id;
  if (z.group !== 'deck' && state.mode === 'flight') setMode('hangar');
  aircraft.setInteriorDeckOpen(id === 'layout');
  renderInteriorZone(id);
  if (focus) {
    setActivePreset(null);
    // flight-deck poses are absolute (inside the cockpit), so cancel the
    // portrait-screen pull-back that the exterior views use
    const extra = z.group === 'deck' ? 1 / getViewScale() : 1;
    flyCamera(z.view.pos, z.view.target, z.group === 'deck' ? 1.05 : 1.25, extra);
  }
  syncInspectionUI();
}

function nextInteriorZone(direction) {
  const idx = INTERIOR_ZONES.findIndex((z) => z.id === state.interiorZone);
  const next = INTERIOR_ZONES[(idx + direction + INTERIOR_ZONES.length) % INTERIOR_ZONES.length];
  setInteriorZone(next.id, { focus: true });
}

function setCabinConfig(id) {
  if (!aircraft || !CONFIG_BY_ID[id]) return;
  state.cabinConfig = id;
  aircraft.setCabinConfig(id);
  if (state.inspect === 'interior' && state.interiorZone === 'layout') renderInteriorZone('layout');
  syncInspectionUI();
}

function interiorAnchor(z) {
  const deck = aircraft?.deckAnchors || {};
  if (deck[z.id]) return deck[z.id];
  return tmpAnchor.fromArray(z.anchor);
}

function updateInteriorHotspots() {
  const show = state.inspect === 'interior' && !state.engineLabOpen && aircraft && camera;
  if (!show) {
    Object.values(interiorHotspotEls).forEach((el) => {
      el.classList.remove('is-visible');
      el.tabIndex = -1;
    });
    return;
  }
  const group = ZONE_BY_ID[state.interiorZone]?.group || 'cabin';
  camera.updateMatrixWorld();
  aircraft.root.updateMatrixWorld(true);
  const w = window.innerWidth;
  const h = window.innerHeight;
  const cardRect = byId('featureCard')?.getBoundingClientRect();
  const studioRect = byId('studioPanel')?.getBoundingClientRect();
  const dockRect = byId('interiorDock')?.getBoundingClientRect();
  const topbarRect = $('.topbar')?.getBoundingClientRect();
  const studioVisible = w > 1120 && studioRect;
  const inside = (x, y, r, pad = 6) =>
    Boolean(r) && x > r.left - pad && x < r.right + pad && y > r.top - pad && y < r.bottom + pad;
  for (const z of INTERIOR_ZONES) {
    const el = interiorHotspotEls[z.id];
    if (!el) continue;
    let visible = z.group === group;
    if (visible) {
      tmpProject.copy(interiorAnchor(z));
      aircraft.root.localToWorld(tmpProject);
      tmpProject.project(camera);
      visible =
        tmpProject.z > -1 && tmpProject.z < 1 && Math.abs(tmpProject.x) <= 1.02 && Math.abs(tmpProject.y) <= 1.0;
      if (visible) {
        const x = (tmpProject.x * 0.5 + 0.5) * w;
        const y = (-tmpProject.y * 0.5 + 0.5) * h;
        if (
          inside(x, y, cardRect, 8) ||
          inside(x, y, dockRect, 8) ||
          inside(x, y, topbarRect, 4) ||
          (studioVisible && inside(x, y, studioRect, 8))
        ) {
          visible = false;
        }
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      }
    }
    el.classList.toggle('is-visible', visible);
    el.tabIndex = visible ? 0 : -1;
  }
}

function updateEngineHotspots() {
  if (!state.engineLabOpen || !engineLab || !camera) {
    Object.values(engineHotspotEls).forEach((el) => {
      el.classList.remove('is-visible');
      el.tabIndex = -1;
    });
    return;
  }
  engineLab.root.updateMatrixWorld(true);
  camera.updateMatrixWorld();
  const w = window.innerWidth;
  const h = window.innerHeight;
  const cardRect = byId('featureCard')?.getBoundingClientRect();
  const studioRect = byId('studioPanel')?.getBoundingClientRect();
  const topbarRect = $('.topbar')?.getBoundingClientRect();
  const heroRect = $('.hero')?.getBoundingClientRect();
  const studioVisible = w > 1120 && studioRect;
  const inside = (x, y, r, pad = 6) =>
    Boolean(r) && x > r.left - pad && x < r.right + pad && y > r.top - pad && y < r.bottom + pad;

  for (const modInfo of ENGINE_MODULES) {
    const el = engineHotspotEls[modInfo.id];
    const anchor = engineAnchorObjects[modInfo.id];
    if (!el || !anchor) continue;
    anchor.getWorldPosition(tmpAnchor);
    tmpProject.copy(tmpAnchor).project(camera);
    let visible =
      tmpProject.z > -1 &&
      tmpProject.z < 1 &&
      Math.abs(tmpProject.x) <= 1.06 &&
      Math.abs(tmpProject.y) <= 1.05 &&
      (state.engineLabExploded || modInfo.id === state.engineModule);
    if (visible) {
      const x = (tmpProject.x * 0.5 + 0.5) * w;
      const y = (-tmpProject.y * 0.5 + 0.5) * h;
      if (
        inside(x, y, cardRect, 8) ||
        inside(x, y, topbarRect, 4) ||
        inside(x, y, heroRect, 8) ||
        (studioVisible && inside(x, y, studioRect, 8))
      ) {
        visible = false;
      }
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
    }
    el.classList.toggle('is-visible', visible);
    el.tabIndex = visible ? 0 : -1;
  }
}

function updateExplodedLabels(now, force = false) {
  if (!aircraft || !camera) return;
  const show = state.inspect === 'exploded' && !state.engineLabOpen && state.explodeAmount > 0.35;
  if (!show) {
    for (const entry of explodeAnchors) entry.el.classList.remove('is-visible');
    return;
  }
  if (!force && now - lastExplodedLabelUpdate < 40) return;
  lastExplodedLabelUpdate = now;
  camera.updateMatrixWorld();
  aircraft.root.updateMatrixWorld(true);
  const w = window.innerWidth;
  const h = window.innerHeight;
  for (const entry of explodeAnchors) {
    entry.anchor.getWorldPosition(tmpAnchor);
    tmpProject.copy(tmpAnchor).project(camera);
    const visible =
      tmpProject.z > -1 && tmpProject.z < 1 && Math.abs(tmpProject.x) <= 1.08 && Math.abs(tmpProject.y) <= 1.08;
    entry.el.classList.toggle('is-visible', visible);
    if (visible) {
      const x = (tmpProject.x * 0.5 + 0.5) * w;
      const y = (-tmpProject.y * 0.5 + 0.5) * h;
      const align = entry.align === 'left' ? 'translate(-100%, -135%)' : 'translate(-50%, -135%)';
      entry.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) ${align}`;
    }
  }
}

function setMode(mode, { instant = false } = {}) {
  if (mode !== 'hangar' && mode !== 'flight') return;
  let leftLab = false;
  if (mode === 'flight') {
    if (state.engineLabOpen) leftLab = leaveEngineLab();
    // the sky can be watched from outside or from the pilots' seats
    if (state.inspect !== 'exterior' && !inDeck()) setInspectMode('exterior');
  }
  if (state.mode === mode) return;
  state.mode = mode;
  document.body.classList.toggle('is-flight', mode === 'flight');
  byId('modeSwitch').dataset.mode = mode;
  applyTargets();

  if (mode === 'flight') {
    // A retracted-gear feature cannot be inspected in flight; shift the card to propulsion.
    if (state.featureId === 'gear') {
      state.selectedPin = state.selectedPin === 'gear' ? null : state.selectedPin;
      state.featureId = 'leap';
      renderFeature('leap');
    }
    if (state.selectedPin === 'gear') state.selectedPin = null;
    if (instant) state.flightMix = 1;
  } else if (instant) {
    state.flightMix = 0;
  }
  syncControlsUI();
  syncEnvironmentInstant(instant);
  updateHotspotButtons();
  if (mode === 'flight' && leftLab) {
    renderFeature(state.preLabFeature || 'leap');
    setActivePreset('overview');
    flyCamera(PRESET_BY_ID.overview.pos, PRESET_BY_ID.overview.target, 1.3, 1);
  }
}

function syncEnvironmentInstant(instant) {
  if (!instant) return;
  const fm = state.mode === 'flight' ? 1 : 0;
  state.flightMix = fm;
  if (floorGroup) {
    floorGroup.visible = fm < 0.97;
    floorGroup.position.y = -14 * easeInOut(fm);
  }
  for (const c of cloudItems) {
    c.sprite.visible = fm > 0.01;
    c.mat.opacity = fm * c.baseOpacity;
  }
  if (sunSprite) {
    sunSprite.visible = fm > 0.01;
    sunSprite.material.opacity = fm * 0.86;
  }
  if (scene && scene.fog) {
    scene.fog.color.lerpColors(STUDIO_FOG, SKY_FOG, fm);
    scene.fog.near = lerp(95, 108, fm);
    scene.fog.far = lerp(230, 285, fm);
  }
}

function syncControlsUI() {
  const flying = state.mode === 'flight';
  byId('modeSwitch').dataset.mode = state.mode;
  $$('.mode-btn').forEach((btn) => {
    const active = btn.dataset.mode === state.mode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const gear = byId('toggleGear');
  gear.disabled = flying;
  gear.checked = flying ? false : state.gearDown;
  byId('gearState').textContent = flying ? 'Retracted automatically' : state.gearDown ? 'Deployed' : 'Retracted';

  const engines = byId('toggleEngines');
  engines.disabled = flying;
  engines.checked = flying ? true : state.enginesOn;
  byId('engineState').textContent = flying ? 'Flight power' : state.enginesOn ? 'Spooling · idle' : 'Spooled down';

  byId('toggleOrbit').checked = state.autoRotate;
  byId('orbitState').textContent = state.autoRotate ? 'Slow orbit' : 'Manual camera';
  syncFlightControlsUI();
  let note = flying ? 'IN FLIGHT · CLOUD LAYER ACTIVE' : 'HANGAR · STUDIO LIGHTING';
  if (state.engineLabOpen) note = 'ENGINE LAB · SCHEMATIC MECHANISM';
  else if (state.inspect === 'xray') note = 'X-RAY · STRUCTURES EXPOSED';
  else if (state.inspect === 'exploded') note = 'EXPLODED VIEW · COMPONENT BREAKDOWN';
  else if (state.inspect === 'cutaway') note = 'CUTAWAY · INTERIOR VISIBLE';
  byId('studioNote').textContent = note;
  document.body.classList.toggle('engines-off', !flying && !state.enginesOn);
  syncInspectionUI();
}

function flyCamera(pos, target, duration = 1.35, extra = 1) {
  if (!camera || !controls) return;
  const dur = state.reducedMotion ? Math.min(duration, 0.45) : duration;
  const pose = adjustedPose(pos, target, extra);
  state.cameraTween = {
    fromPos: camera.position.clone(),
    toPos: pose.pos,
    fromTarget: controls.target.clone(),
    toTarget: pose.target,
    t: 0,
    duration: Math.max(0.15, dur),
  };
}

function setPreset(id) {
  const p = PRESET_BY_ID[id];
  if (!p) return;
  if (state.engineLabOpen) {
    leaveEngineLab();
    renderFeature(state.preLabFeature || 'leap');
  }
  if (p.interiorZone) {
    setInteriorZone(p.interiorZone, { focus: true });
    return;
  }
  if (state.inspect === 'interior') setInspectMode('exterior');
  state.selectedPin = null;
  setActivePreset(id);
  updateHotspotButtons();
  const extra = p.id === 'low' && getViewScale() > 1 ? 1.38 : 1;
  flyCamera(p.pos, p.target, 1.35, extra);
}

function selectHotspot(id, { focus = true } = {}) {
  const h = HOTSPOT_BY_ID[id];
  if (!h) return;
  if (state.engineLabOpen) leaveEngineLab();
  if (state.inspect === 'interior') setInspectMode('exterior');
  if (id === 'gear' && state.mode === 'flight') {
    // bring the gear back down so it can be inspected
    state.gearDown = true;
    setMode('hangar');
  }
  if (id === 'gear' && !state.gearDown) {
    state.gearDown = true;
    applyTargets();
    syncControlsUI();
  }
  state.selectedPin = id;
  renderFeature(id);
  if (focus) {
    setActivePreset(null);
    flyCamera(h.view.pos, h.view.target, 1.3, 1);
  }
}

function nextFeature(direction) {
  const idx = HOTSPOTS.findIndex((h) => h.id === state.featureId);
  const next = HOTSPOTS[(idx + direction + HOTSPOTS.length) % HOTSPOTS.length];
  selectHotspot(next.id, { focus: true });
  const btn = hotspotEls[next.id];
  if (btn) btn.focus({ preventScroll: true });
}

function resetAll() {
  if (!aircraft) return;
  if (sim?.active) sim.stop();
  if (state.mode === 'flight') setMode('hangar', { instant: false });
  if (state.engineLabOpen) leaveEngineLab();
  if (state.inspect !== 'exterior') setInspectMode('exterior');
  state.exploded = false;
  state.explodeAmount = 0;
  aircraft.setInspectMode('exterior');
  aircraft.setExplode(0);
  setLivery('comac');
  if (state.cabinConfig !== DEFAULT_CABIN_CONFIG) setCabinConfig(DEFAULT_CABIN_CONFIG);
  state.interiorZone = 'layout';
  state.controlsOpen = false;
  state.controlDemo = null;
  state.flaps = 0;
  state.speedbrake = false;
  setStick(0, 0);
  setRudder(0);
  heldKeys.clear();
  state.gearDown = true;
  state.enginesOn = true;
  state.autoRotate = false;
  state.selectedPin = 'leap';
  state.featureId = 'leap';
  state.userTouchedAutoRotate = false;
  state.preset = 'overview';
  renderFeature('leap');
  applyTargets();
  syncControlsUI();
  setActivePreset('overview');
  updateHotspotButtons();
  flyCamera(PRESET_BY_ID.overview.pos, PRESET_BY_ID.overview.target, 1.3, 1);
  setStudioOpen(false);
}

// ---------------------------------------------------------------------------
// Studio / mobile UI
// ---------------------------------------------------------------------------

function setStudioOpen(open) {
  state.studioOpen = Boolean(open);
  document.body.classList.toggle('studio-open', state.studioOpen);
  const toggle = byId('studioToggle');
  if (toggle) toggle.setAttribute('aria-expanded', String(state.studioOpen));
  const panel = byId('studioPanel');
  if (panel) panel.setAttribute('aria-hidden', String(!state.studioOpen && window.innerWidth <= 1120));
}

// ---------------------------------------------------------------------------
// Event wiring
// ---------------------------------------------------------------------------

function wireEvents() {
  byId('viewDock').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-preset]');
    if (btn) setPreset(btn.dataset.preset);
  });

  byId('liveryList').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-livery]');
    if (btn) setLivery(btn.dataset.livery);
  });
  byId('liveryList').addEventListener('keydown', (e) => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    e.preventDefault();
    const idx = LIVERIES.findIndex((l) => l.id === state.livery);
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1;
    const next = LIVERIES[(idx + dir + LIVERIES.length) % LIVERIES.length];
    setLivery(next.id);
    $(`.livery-btn[data-livery="${next.id}"]`)?.focus();
  });

  byId('modeSwitch').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-mode]');
    if (btn) setMode(btn.dataset.mode);
  });

  byId('toggleGear').addEventListener('change', (e) => setGearDown(e.target.checked));
  byId('toggleEngines').addEventListener('change', (e) => setEnginesOn(e.target.checked));
  byId('toggleOrbit').addEventListener('change', (e) => setAutoRotate(e.target.checked));
  byId('toggleControls').addEventListener('change', (e) => setControlsOpen(e.target.checked));

  const controlDock = byId('controlDock');
  controlDock.addEventListener('click', (e) => {
    const flap = e.target.closest('button[data-flaps]');
    if (flap) {
      stopControlCheck();
      setFlaps(Number(flap.dataset.flaps));
      return;
    }
    if (e.target.closest('#speedbrakeBtn')) {
      stopControlCheck();
      setSpeedbrake(!state.speedbrake);
    } else if (e.target.closest('#controlCheckBtn')) {
      if (state.controlDemo) stopControlCheck();
      else startControlCheck();
    } else if (e.target.closest('#controlExitBtn')) {
      setControlsOpen(false);
    }
  });
  // stick pad: drag to deflect, springs back to centre on release
  const pad = byId('stickPad');
  const padMove = (e) => {
    const r = pad.getBoundingClientRect();
    setStick(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
  };
  pad.addEventListener('pointerdown', (e) => {
    stopControlCheck();
    pad.setPointerCapture(e.pointerId);
    pad.classList.add('is-held');
    padMove(e);
  });
  pad.addEventListener('pointermove', (e) => {
    if (pad.classList.contains('is-held')) padMove(e);
  });
  const padRelease = () => {
    pad.classList.remove('is-held');
    setStick(0, 0);
  };
  pad.addEventListener('pointerup', padRelease);
  pad.addEventListener('pointercancel', padRelease);
  pad.addEventListener('keydown', (e) => {
    const map = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (!map[e.key]) return;
    e.preventDefault();
    e.stopPropagation();
    stopControlCheck();
    setStick(...map[e.key]);
  });
  pad.addEventListener('keyup', () => setStick(0, 0));
  pad.addEventListener('blur', () => setStick(0, 0));
  const rudderInput = byId('rudderInput');
  rudderInput.addEventListener('input', () => {
    stopControlCheck();
    setRudder(Number(rudderInput.value) / 100);
  });
  const rudderRelease = () => {
    rudderInput.value = '0';
    setRudder(0);
  };
  rudderInput.addEventListener('pointerup', rudderRelease);
  rudderInput.addEventListener('pointercancel', rudderRelease);
  rudderInput.addEventListener('keyup', rudderRelease);
  rudderInput.addEventListener('blur', rudderRelease);
  window.addEventListener('keyup', (e) => {
    if (sim?.active) sim.onKey(e, false);
    heldKeys.delete(e.key.toLowerCase());
  });
  byId('simStartBtn').addEventListener('click', () => sim?.start());
  window.addEventListener('blur', () => heldKeys.clear());

  byId('inspectGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-inspect]');
    if (btn) setInspectMode(btn.dataset.inspect);
  });
  byId('inspectExit').addEventListener('click', () => {
    if (state.engineLabOpen) closeEngineLab();
    else setInspectMode('exterior');
  });
  byId('engineDock').addEventListener('click', (e) => {
    const modBtn = e.target.closest('button[data-engine-module]');
    if (modBtn) {
      setEngineModule(modBtn.dataset.engineModule, { focus: true });
      return;
    }
    if (e.target.closest('#engineExitBtn')) closeEngineLab();
    else if (e.target.closest('#engineExplodeBtn')) toggleEngineExploded();
    else if (e.target.closest('#enginePlayBtn')) toggleEnginePlaying();
    else if (e.target.closest('#engineAirflowBtn')) toggleEngineAirflow();
  });
  byId('interiorDock').addEventListener('click', (e) => {
    const zoneBtn = e.target.closest('button[data-interior-zone]');
    if (zoneBtn) {
      setInteriorZone(zoneBtn.dataset.interiorZone, { focus: true });
      return;
    }
    const cfgBtn = e.target.closest('button[data-cabin-config]');
    if (cfgBtn) {
      setCabinConfig(cfgBtn.dataset.cabinConfig);
      return;
    }
    if (e.target.closest('#interiorExitBtn')) setInspectMode('exterior');
  });
  byId('interiorHotspots').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-interior-zone]');
    if (btn) setInteriorZone(btn.dataset.interiorZone, { focus: true });
  });
  byId('engineHotspots').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-engine-module]');
    if (btn) setEngineModule(btn.dataset.engineModule, { focus: true });
  });

  byId('hotspots').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-hotspot]');
    if (btn) selectHotspot(btn.dataset.hotspot, { focus: true });
  });

  byId('featureDots').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-hotspot]');
    if (btn) selectHotspot(btn.dataset.hotspot, { focus: true });
  });
  byId('featurePrev').addEventListener('click', () => {
    if (state.engineLabOpen) nextEngineModule(-1);
    else if (state.inspect === 'interior') nextInteriorZone(-1);
    else nextFeature(-1);
  });
  byId('featureNext').addEventListener('click', () => {
    if (state.engineLabOpen) nextEngineModule(1);
    else if (state.inspect === 'interior') nextInteriorZone(1);
    else nextFeature(1);
  });

  byId('resetBtn').addEventListener('click', resetAll);
  byId('brandHome').addEventListener('click', (e) => {
    e.preventDefault();
    resetAll();
  });

  byId('studioToggle').addEventListener('click', () => setStudioOpen(!state.studioOpen));
  byId('studioClose').addEventListener('click', () => setStudioOpen(false));

  const about = byId('aboutDialog');
  byId('aboutBtn').addEventListener('click', () => {
    if (typeof about.showModal === 'function') about.showModal();
    else about.setAttribute('open', '');
  });
  byId('aboutClose').addEventListener('click', () => {
    if (typeof about.close === 'function') about.close();
    else about.removeAttribute('open');
  });
  about.addEventListener('click', (e) => {
    if (e.target === about) {
      const r = about.getBoundingClientRect();
      const inside =
        e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) about.close?.();
    }
  });

  // close the slide-over studio when interacting with anything behind it
  document.addEventListener('pointerdown', (e) => {
    if (!state.studioOpen || window.innerWidth > 1120) return;
    if (e.target.closest?.('#studioPanel') || e.target.closest?.('#studioToggle')) return;
    setStudioOpen(false);
  });

  window.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    if (about.open) return;
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    // in the simulator every key belongs to the aircraft
    if (sim?.active) {
      sim.onKey(e, true);
      return;
    }
    const k = e.key.toLowerCase();
    const preset = CAMERA_PRESETS.find((p) => p.key === e.key);
    if (preset) {
      e.preventDefault();
      setPreset(preset.id);
      return;
    }
    if (k === 'escape' && state.engineLabOpen) {
      closeEngineLab();
      return;
    }
    if (k === 'escape' && state.inspect === 'interior' && !state.studioOpen) {
      setInspectMode('exterior');
      return;
    }
    if (k === ' ') {
      if (state.engineLabOpen && tag !== 'BUTTON' && tag !== 'A') {
        e.preventDefault();
        toggleEnginePlaying();
      }
      return;
    }
    if (['w', 'a', 's', 'd', ',', '.'].includes(k)) {
      // held keys fly the stick and rudder
      if (!e.repeat) {
        stopControlCheck();
        heldKeys.add(k);
      }
      return;
    }
    if (k === '[' || k === ']') {
      stopControlCheck();
      setFlaps(state.flaps + (k === ']' ? 1 : -1));
    } else if (k === 'b') {
      stopControlCheck();
      setSpeedbrake(!state.speedbrake);
    } else if (k === 'k') {
      if (state.controlDemo) stopControlCheck();
      else startControlCheck();
    } else if (k === 'g') {
      if (state.mode === 'hangar') setGearDown(!state.gearDown);
    } else if (k === 'f') {
      setMode(state.mode === 'flight' ? 'hangar' : 'flight');
    } else if (k === 'o') {
      setAutoRotate(!state.autoRotate);
    } else if (k === 'r') {
      resetAll();
    } else if (k === 'x') {
      setInspectMode(state.inspect === 'xray' ? 'exterior' : 'xray');
    } else if (k === 'e') {
      setInspectMode(state.inspect === 'exploded' ? 'exterior' : 'exploded');
    } else if (k === 'c') {
      setInspectMode(state.inspect === 'cutaway' ? 'exterior' : 'cutaway');
    } else if (k === 'i') {
      setInspectMode(state.inspect === 'interior' ? 'exterior' : 'interior');
    } else if (k === 'l') {
      if (state.engineLabOpen) closeEngineLab();
      else openEngineLab();
    } else if (k === 'escape' && state.studioOpen) {
      setStudioOpen(false);
    }
  });

  window.addEventListener('resize', () => {
    if (!state.studioOpen || window.innerWidth > 1120) {
      byId('studioPanel').setAttribute('aria-hidden', 'false');
    } else {
      byId('studioPanel').setAttribute('aria-hidden', 'true');
    }
  });
}

// ---------------------------------------------------------------------------
// Per-frame work
// ---------------------------------------------------------------------------

function isVisibleChain(obj) {
  let o = obj;
  while (o) {
    if (o.visible === false) return false;
    o = o.parent;
  }
  return true;
}

function updateHotspots(now, force = false) {
  if (!aircraft || !camera) return;
  if (state.engineLabOpen || state.inspect !== 'exterior') {
    Object.values(hotspotEls).forEach((el) => {
      el.classList.remove('is-visible');
      el.tabIndex = -1;
    });
    return;
  }
  const doOcclusion = force || now - state.lastHotspotCheck >= 72;
  if (doOcclusion) state.lastHotspotCheck = now;
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.updateMatrixWorld();
  aircraft.root.updateMatrixWorld(true);
  const cardRect = byId('featureCard')?.getBoundingClientRect();
  const dockRect = byId('viewDock')?.getBoundingClientRect();
  const studioRect = byId('studioPanel')?.getBoundingClientRect();
  const studioVisible = w > 1120 && studioRect;
  const inside = (x, y, r, pad = 6) =>
    Boolean(r) && x > r.left - pad && x < r.right + pad && y > r.top - pad && y < r.bottom + pad;

  for (const hdata of HOTSPOTS) {
    const el = hotspotEls[hdata.id];
    const anchor = anchors[hdata.id];
    if (!el || !anchor) continue;
    if (hdata.id === 'gear' && (state.mode === 'flight' || aircraft.getGear() > 0.25)) {
      el.classList.remove('is-visible');
      el.tabIndex = -1;
      continue;
    }
    anchor.getWorldPosition(tmpAnchor);
    const dist = tmpAnchor.distanceTo(camera.position);
    tmpProject.copy(tmpAnchor).project(camera);
    if (
      tmpProject.z > 1 ||
      tmpProject.z < -1 ||
      Math.abs(tmpProject.x) > 1.06 ||
      Math.abs(tmpProject.y) > 1.06
    ) {
      el.classList.remove('is-visible');
      el.tabIndex = -1;
      continue;
    }

    if (doOcclusion || hotspotOccluded[hdata.id] === undefined) {
      let occluded = false;
      tmpDir.copy(tmpAnchor).sub(camera.position).normalize();
      raycaster.set(camera.position, tmpDir);
      raycaster.far = dist;
      raycaster.near = 0;
      const hits = raycaster.intersectObject(aircraft.root, true);
      for (const hit of hits) {
        const o = hit.object;
        if (o.userData?.noOcclude) continue;
        if (!isVisibleChain(o)) continue;
        if (hit.distance < dist - 0.62) occluded = true;
        break;
      }
      hotspotOccluded[hdata.id] = occluded;
    }
    const x = (tmpProject.x * 0.5 + 0.5) * w;
    const y = (-tmpProject.y * 0.5 + 0.5) * h;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    const coveredByUi =
      inside(x, y, cardRect, 9) ||
      inside(x, y, dockRect, 9) ||
      (studioVisible && inside(x, y, studioRect, 9));
    const visible = !hotspotOccluded[hdata.id] && !coveredByUi;
    if (studioVisible) {
      el.classList.toggle('hotspot--left', x + 150 > studioRect.left);
    } else {
      el.classList.remove('hotspot--left');
    }
    el.classList.toggle('is-visible', visible);
    el.tabIndex = visible ? 0 : -1;
  }
}

function animate(now) {
  requestAnimationFrame(animate);
  if (!state.ready) return;
  const rawDt = (now - lastFrameTime) / 1000;
  lastFrameTime = now;
  const dt = clamp(Number.isFinite(rawDt) ? rawDt : 0.016, 0, 0.05);
  const motion = state.reducedMotion ? 0.25 : 1;
  state.time += dt;

  // camera tween
  if (state.cameraTween) {
    const tw = state.cameraTween;
    tw.t += dt;
    const k = easeInOut(clamp(tw.t / tw.duration));
    camera.position.lerpVectors(tw.fromPos, tw.toPos, k);
    controls.target.lerpVectors(tw.fromTarget, tw.toTarget, k);
    if (tw.t >= tw.duration) state.cameraTween = null;
  }
  controls.update();

  // ease the field of view between the exterior lens and the cockpit lens
  const fovTarget = getViewFov();
  if (Math.abs(camera.fov - fovTarget) > 0.05) {
    camera.fov += (fovTarget - camera.fov) * (1 - Math.exp(-dt * 5));
    camera.updateProjectionMatrix();
  }

  // flight environment blend
  const targetMix = state.mode === 'flight' ? 1 : 0;
  const rate = 1 - Math.exp(-dt * (state.reducedMotion ? 6.5 : 3.1));
  state.flightMix += (targetMix - state.flightMix) * rate;
  if (Math.abs(targetMix - state.flightMix) < 0.001) state.flightMix = targetMix;
  const fm = state.flightMix;
  const fe = easeInOut(fm);
  const labOpen = state.engineLabOpen;

  // exploded-view easing (pieces fly out while the centre shell turns ghost)
  const explodeTarget = !labOpen && state.inspect === 'exploded' ? 1 : 0;
  state.explodeAmount += (explodeTarget - state.explodeAmount) * (1 - Math.exp(-dt * (state.reducedMotion ? 8 : 4.2)));
  if (Math.abs(explodeTarget - state.explodeAmount) < 0.001) state.explodeAmount = explodeTarget;
  aircraft.setExplode(state.explodeAmount);

  // aircraft systems
  const simOn = Boolean(sim?.active);
  if (simOn) sim.update(rawDt);
  updateFlightControls(dt);
  aircraft.update(dt, state.time, {
    motionRate: state.reducedMotion && !simOn ? 4 : 1,
    airborne: simOn ? sim.airborne : fm,
    fanSpeed: state.fanTarget,
    power: state.powerTarget,
    gearTarget: state.gearTarget,
    jetStrength:
      fm * (state.mode === 'flight' || state.enginesOn ? 1 : 0) * (state.engineLabOpen ? 0 : 1) * (simOn ? sim.thrust : 1),
  });
  if (labOpen && engineLab) engineLab.update(dt, state.time);

  // gentle flight motion (root only; anchors & lights travel with it)
  // (held still while the camera is inside, or the cockpit would swim around it)
  const ride = fm * motion * (state.inspect === 'interior' ? 0 : 1);
  const fly = fm * (state.inspect === 'interior' ? 0 : 1);
  if (!simOn) {
    aircraft.root.position.y = ride * (0.08 + Math.sin(state.time * 0.85) * 0.16);
    aircraft.root.rotation.z = ride * Math.sin(state.time * 0.55) * 0.012 + fly * state.attitude.pitch;
    aircraft.root.rotation.x = ride * Math.sin(state.time * 0.43 + 1.2) * 0.007 + fly * state.attitude.roll;
    aircraft.root.rotation.y = fly * state.attitude.yaw;
  }

  // floor / clouds / sun
  if (floorGroup) {
    floorGroup.position.y = -14 * fe;
    floorGroup.visible = fm < 0.972;
  }
  for (const c of cloudItems) {
    // the simulator has its own cloud layer out in the world
    if (fm < 0.004 || simOn) {
      c.sprite.visible = false;
      continue;
    }
    c.sprite.visible = true;
    c.mat.opacity = fm * c.baseOpacity * (0.86 + 0.14 * Math.sin(state.time * 0.18 + c.phase));
    c.sprite.position.x = c.baseX + Math.sin(state.time * 0.035 * c.speed + c.phase) * c.drift;
    c.sprite.position.y = c.baseY + Math.sin(state.time * 0.22 + c.phase) * 0.2 * motion;
    const sc = c.baseSize * (0.94 + 0.06 * Math.sin(state.time * 0.2 + c.phase));
    c.sprite.scale.set(sc, sc * 0.5, 1);
  }
  if (sunSprite) {
    sunSprite.visible = fm > 0.005 && !simOn;
    sunSprite.material.opacity = fm * 0.88;
  }

  // fog & light mood
  scene.fog.color.lerpColors(STUDIO_FOG, SKY_FOG, fm);
  scene.fog.near = simOn ? 2500 : lerp(95, 108, fm);
  scene.fog.far = simOn ? 58000 : lerp(230, 285, fm);
  hemiLight.intensity = lerp(0.64, 0.95, fm);
  keyLight.intensity = lerp(2.05, 2.75, fm);
  fillLight.intensity = lerp(0.86, 1.35, fm);
  rimLight.intensity = lerp(1.24, 1.8, fm);
  scene.environmentIntensity = lerp(0.7, 0.88, fm);
  renderer.toneMappingExposure = lerp(1.0, 1.04, fm);

  // hotspots (cheap, 20 Hz projected; ray test also throttled indirectly by reusing 48ms cadence)
  updateHotspots(now);
  updateEngineHotspots();
  updateInteriorHotspots();
  updateExplodedLabels(now);

  renderer.render(scene, camera);
}

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------

async function boot() {
  populateUI();
  wireEvents();
  state.reducedMotion = prefersReduced();
  setStudioOpen(false);
  try {
    await setLoader(10, 'SPINNING UP RUNTIME');
    await initScene();
    await setLoader(74, 'MIXING ALUMINIUM, PAINT & LIGHT');
    // let the paint settle for one frame before compiling the first draw
    aircraft.update(0.016, 0, {
      fanSpeed: state.fanTarget,
      power: state.powerTarget,
      gearTarget: state.gearTarget,
    });
    renderFeature('leap');
    setActivePreset('overview');
    updateHotspotButtons();
    syncControlsUI();
    await setLoader(90, 'CALIBRATING CAMERA & HOTSPOTS');

    renderer.compile(scene, camera);
    lastFrameTime = performance.now();
    state.ready = true;
    requestAnimationFrame(animate);
    await nextFrame();
    await nextFrame();
    updateHotspots(performance.now() + 100, true);
    updateEngineHotspots();
    updateInteriorHotspots();
    updateExplodedLabels(performance.now(), true);
    await setLoader(100, 'CLEARED FOR VIEWING');
    await nextFrame();
    hideLoader();
    window.__C919_READY__ = true;
  } catch (err) {
    console.error(err);
    showFatalError(
      err && err.message
        ? `The 3D viewer could not be initialised: ${err.message}`
        : 'The 3D viewer could not be initialised in this browser.'
    );
  }
}

window.__C919__ = {
  getState: () => ({ ...state, cameraTween: Boolean(state.cameraTween) }),
  setLivery,
  setMode,
  setPreset,
  selectHotspot,
  setGearDown,
  setEnginesOn,
  setAutoRotate,
  setInspectMode,
  openEngineLab,
  closeEngineLab,
  setInteriorZone,
  setCabinConfig,
  setControlsOpen,
  setFlaps,
  setSpeedbrake,
  setStick,
  setRudder,
  startControlCheck,
  stopControlCheck,
  sim: {
    start: () => sim?.start(),
    stop: () => sim?.stop(),
    action: (name) => sim?.action(name),
    advance: (seconds) => sim?.advance(seconds),
    setThrottle: (v) => {
      if (sim?.flight) sim.flight.throttle = v;
    },
    state: () =>
      sim?.active
        ? {
            active: true,
            paused: sim.paused,
            autopilot: sim.autopilot,
            ended: sim.ended,
            phase: sim.atc.phase().id,
            flight: { ...sim.flight },
          }
        : { active: false },
  },
  setEngineModule,
  toggleEngineExploded,
  toggleEnginePlaying,
  toggleEngineAirflow,
  reset: resetAll,
  snapshot: () =>
    camera
      ? {
          camera: camera.position.toArray(),
          target: controls?.target.toArray(),
          flightMix: state.flightMix,
          gear: aircraft?.getGear(),
          controls: aircraft?.getControls(),
          jetFlowVisible: Boolean(aircraft?.jetFlow?.group.visible),
          fanAngle: aircraft?.rotors?.[0]?.rotation.x ?? null,
          inspect: state.inspect,
          exploded: state.exploded,
          explodeAmount: state.explodeAmount,
          engineLab: {
            open: state.engineLabOpen,
            module: state.engineModule,
            exploded: engineLab ? engineLab.getExploded() : false,
            playing: engineLab ? engineLab.getPlaying() : false,
            airflow: engineLab ? engineLab.getAirflow() : false,
            selected: engineLab ? engineLab.getSelected() : null,
          },
          interior: {
            zone: state.interiorZone,
            config: state.cabinConfig,
            seatCount: aircraft?.getCabinInfo().seatCount ?? 0,
            deckOpen: aircraft?.getInteriorDeckOpen() ?? false,
            linerVisible: Boolean(aircraft?.parts.liner.visible),
            tags: Object.fromEntries(
              Object.entries(interiorHotspotEls).map(([id, el]) => [id, el.classList.contains('is-visible')])
            ),
          },
          hotspotVisibility: Object.fromEntries(
            Object.entries(hotspotEls).map(([id, el]) => [id, el.classList.contains('is-visible')])
          ),
        }
      : null,
  debug: () => ({ Box3: THREE.Box3, renderer, scene, camera, controls, aircraft, engineLab, floorGroup, cloudGroup, sunSprite }),
};

boot();
