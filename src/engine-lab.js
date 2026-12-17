import * as THREE from 'three';
import { createGlowTexture } from './textures.js';

// ---------------------------------------------------------------------------
// LEAP-1C Engine Lab
// A standalone, exploded demonstration model. Dimensions and module counts are
// illustrative; the goal is to make the two-spool turbofan cycle legible.
// Local coordinates: +X = front (intake), X = 0 near the middle of the engine.
// ---------------------------------------------------------------------------

const MODULE_SPECS = [
  { id: 'fan', baseX: 1.88, gapK: 2.65, anchorY: 1.52, ringR: 1.13 },
  { id: 'booster', baseX: 1.36, gapK: 1.35, anchorY: 1.18, ringR: 0.7 },
  { id: 'hpc', baseX: 0.72, gapK: 0.56, anchorY: 0.82, ringR: 0.66 },
  { id: 'combustor', baseX: 0.12, gapK: 0.0, anchorY: 1.25, ringR: 0.62 },
  { id: 'hpt', baseX: -0.27, gapK: -0.52, anchorY: 0.8, ringR: 0.66 },
  { id: 'lpt', baseX: -0.79, gapK: -1.25, anchorY: 1.2, ringR: 0.76 },
  { id: 'exhaust', baseX: -1.56, gapK: -2.52, anchorY: 1.04, ringR: 0.9 },
];

const Y_AXIS = new THREE.Vector3(0, 1, 0);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

function latheX(profile, material, segments = 56, phiStart = 0, phiLength = Math.PI * 2) {
  const pts = profile.map(([ax, r]) => new THREE.Vector2(Math.max(r, 0.0002), ax));
  const geo = new THREE.LatheGeometry(pts, segments, phiStart, phiLength);
  geo.rotateZ(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  return mesh;
}

function rodBetween(a, b, radius, material, segments = 12) {
  const dir = b.clone().sub(a);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radius, radius, len, segments, 1, false);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(Y_AXIS, dir.clone().normalize());
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  return mesh;
}

function makeBladeGeometry({ rIn, rOut, chordRoot, chordTip, twistRoot, twistTip, sweep = 0.12 }) {
  const radialSteps = 4;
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
      // curved camber gives each blade a shallow aerofoil-like twist
      const camber = 0.045 * Math.sin(Math.PI * (j / chordSteps)) * Math.sin(Math.PI * s + 0.4);
      const x = sweep * s * s + tang * Math.sin(twist) + camber;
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

function addStageRing(parent, material, { x = 0, rIn, rOut, count, cr, ct, tw, sweep = 0.12, phase = 0 }) {
  const geo = makeBladeGeometry({
    rIn,
    rOut,
    chordRoot: cr,
    chordTip: ct,
    twistRoot: tw,
    twistTip: tw * 0.52,
    sweep,
  });
  const mesh = new THREE.InstancedMesh(geo, material, count);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    dummy.position.set(0, 0, 0);
    dummy.rotation.set((i / count) * Math.PI * 2 + phase, 0, 0);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  mesh.computeBoundingSphere();
  mesh.position.x = x;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  parent.add(mesh);
  return mesh;
}

function ghostRing(parent, x, radius, material, tube = 0.013, segments = 72) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 6, segments), material);
  ring.rotation.y = Math.PI / 2;
  ring.position.x = x;
  parent.add(ring);
  return ring;
}

function createMaterials() {
  const M = {};
  M.ghost = new THREE.MeshBasicMaterial({
    color: 0x4bd8cf,
    transparent: true,
    opacity: 0.065,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
  M.ghostLine = new THREE.LineBasicMaterial({
    color: 0x70e4da,
    transparent: true,
    opacity: 0.6,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
  M.fan = new THREE.MeshStandardMaterial({
    color: 0xc7d2d9,
    metalness: 0.94,
    roughness: 0.24,
    side: THREE.DoubleSide,
    envMapIntensity: 1.15,
  });
  M.blade = new THREE.MeshStandardMaterial({
    color: 0xa7b5be,
    metalness: 0.9,
    roughness: 0.3,
    side: THREE.DoubleSide,
    envMapIntensity: 1.05,
  });
  M.stator = new THREE.MeshStandardMaterial({
    color: 0x4c5b66,
    metalness: 0.78,
    roughness: 0.42,
    side: THREE.DoubleSide,
    envMapIntensity: 0.8,
  });
  M.heat = new THREE.MeshStandardMaterial({
    color: 0xbfa17f,
    metalness: 0.92,
    roughness: 0.3,
    side: THREE.DoubleSide,
    envMapIntensity: 1.0,
  });
  M.turbine = new THREE.MeshStandardMaterial({
    color: 0xc6b9a3,
    metalness: 0.94,
    roughness: 0.27,
    side: THREE.DoubleSide,
    envMapIntensity: 1.1,
  });
  M.chrome = new THREE.MeshStandardMaterial({
    color: 0xe2e8eb,
    metalness: 1.0,
    roughness: 0.13,
    envMapIntensity: 1.25,
  });
  M.steel = new THREE.MeshStandardMaterial({
    color: 0x85949e,
    metalness: 0.9,
    roughness: 0.34,
    envMapIntensity: 0.95,
  });
  M.dark = new THREE.MeshStandardMaterial({
    color: 0x202a31,
    metalness: 0.62,
    roughness: 0.48,
    envMapIntensity: 0.7,
  });
  M.gold = new THREE.MeshStandardMaterial({
    color: 0xc4a166,
    metalness: 0.95,
    roughness: 0.28,
    envMapIntensity: 1.05,
  });
  M.hot = new THREE.MeshStandardMaterial({
    color: 0xff9a3f,
    emissive: 0xff7a20,
    emissiveIntensity: 3.8,
    roughness: 0.35,
    metalness: 0.16,
  });
  M.liner = new THREE.MeshStandardMaterial({
    color: 0x46352d,
    metalness: 0.62,
    roughness: 0.46,
    transparent: true,
    opacity: 0.7,
    side: THREE.DoubleSide,
    envMapIntensity: 0.7,
  });
  M.highlight = new THREE.MeshBasicMaterial({
    color: 0x72f2e3,
    transparent: true,
    opacity: 0.82,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  return M;
}

function coreRadius(s) {
  if (s < 1.85) return lerp(0.55, 0.33, clamp((s - 0.6) / 1.25));
  if (s < 2.2) return lerp(0.33, 0.5, (s - 1.85) / 0.35);
  if (s < 2.9) return lerp(0.5, 0.45, (s - 2.2) / 0.7);
  if (s < 3.55) return lerp(0.45, 0.56, (s - 2.9) / 0.65);
  return lerp(0.56, 0.16, clamp((s - 3.55) / 1.25));
}

export function createEngineLab() {
  const root = new THREE.Group();
  root.name = 'LEAP-1C Engine Lab';
  root.position.set(0, 7.05, 0);
  root.scale.setScalar(1.75);
  root.visible = false;

  const m = createMaterials();
  const glowTex = createGlowTexture();
  const modules = new Map();
  const rotors = [];
  let explode = 1;
  let explodeTarget = 1;
  let playing = true;
  let selectedId = 'fan';
  let time = 0;

  const addModule = (id, anchorY = 0.9) => {
    const spec = MODULE_SPECS.find((s) => s.id === id);
    const g = new THREE.Group();
    g.name = `lab-${id}`;
    g.position.x = spec.baseX;
    root.add(g);
    const highlight = new THREE.Mesh(new THREE.TorusGeometry(spec.ringR, 0.015, 6, 64), m.highlight);
    highlight.rotation.y = Math.PI / 2;
    highlight.visible = false;
    highlight.renderOrder = 5;
    g.add(highlight);
    const anchor = new THREE.Object3D();
    anchor.position.set(0, anchorY, 0);
    g.add(anchor);
    const mod = { ...spec, group: g, highlight, anchor, rotors: [] };
    modules.set(id, mod);
    return mod;
  };
  const addRotor = (mod, object, speed) => {
    mod.rotors.push({ object, speed });
    rotors.push({ object, speed });
  };

  // ---- 01 Fan & spinner ---------------------------------------------------
  {
    const mod = addModule('fan', 1.52);
    const cowl = latheX(
      [
        [0.62, 1.18],
        [0.5, 1.28],
        [0.2, 1.34],
        [-0.16, 1.34],
        [-0.48, 1.2],
      ],
      m.ghost,
      64
    );
    cowl.name = 'ghost-fan-cowl';
    mod.group.add(cowl);
    // ghost wireframe rim of the fan cowl
    const wire = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.LatheGeometry(
        [
          new THREE.Vector2(1.18, 0.62),
          new THREE.Vector2(1.3, 0.4),
          new THREE.Vector2(1.34, 0.05),
          new THREE.Vector2(1.3, -0.24),
          new THREE.Vector2(1.2, -0.48),
        ].map((p) => new THREE.Vector2(p.x, p.y)),
        12
      ).rotateZ(-Math.PI / 2)),
      m.ghostLine
    );
    wire.material.opacity = 0.18;
    mod.group.add(wire);
    ghostRing(mod.group, 0.62, 1.18, m.ghostLine, 0.02);
    ghostRing(mod.group, -0.48, 1.2, m.ghostLine, 0.018);
    ghostRing(mod.group, 0.08, 1.345, m.ghostLine, 0.011);
    // intake lip (ghost chrome ring)
    const lip = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.045, 11, 72), m.chrome);
    lip.material = m.chrome.clone();
    lip.material.transparent = true;
    lip.material.opacity = 0.42;
    lip.rotation.y = Math.PI / 2;
    lip.position.x = 0.62;
    mod.group.add(lip);

    const rotor = new THREE.Group();
    rotor.position.x = 0.0;
    mod.group.add(rotor);
    addStageRing(rotor, m.fan, { x: 0, rIn: 0.235, rOut: 0.94, count: 20, cr: 0.14, ct: 0.25, tw: 0.8, sweep: 0.3 });
    const spinnerGeo = new THREE.ConeGeometry(0.24, 0.58, 36, 1, false);
    spinnerGeo.rotateZ(-Math.PI / 2);
    const spinner = new THREE.Mesh(spinnerGeo, m.chrome);
    spinner.position.x = 0.29;
    rotor.add(spinner);
    // painted spiral marker on the spinner shows rotation
    const markGeo = new THREE.TorusGeometry(0.165, 0.012, 6, 28, Math.PI * 1.1);
    const mark = new THREE.Mesh(markGeo, m.gold);
    mark.rotation.y = Math.PI / 2;
    mark.position.x = 0.17;
    // (visible as a short arc when the fan turns)
    const markPivot = new THREE.Group();
    markPivot.position.set(0.135, 0, 0);
    markPivot.rotation.x = 0.7;
    mark.scale.set(0.8, 0.8, 0.8);
    markPivot.add(mark);
    rotor.add(markPivot);
    const spinnerBase = new THREE.Mesh(new THREE.CylinderGeometry(0.242, 0.242, 0.08, 36), m.steel);
    spinnerBase.rotation.z = -Math.PI / 2;
    spinnerBase.position.x = -0.02;
    rotor.add(spinnerBase);
    const fanDisk = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.055, 10, 36), m.steel);
    fanDisk.rotation.y = Math.PI / 2;
    fanDisk.position.x = -0.08;
    rotor.add(fanDisk);
    addRotor(mod, rotor, 2.2);
  }

  // ---- 02 Booster / LP compressor ----------------------------------------
  {
    const mod = addModule('booster', 0.86);
    const drum = latheX(
      [
        [0.23, 0.26],
        [0.14, 0.29],
        [0.0, 0.31],
        [-0.14, 0.34],
        [-0.25, 0.36],
      ],
      m.steel,
      36
    );
    mod.group.add(drum);
    const rotor = new THREE.Group();
    mod.group.add(rotor);
    const stages = [
      [0.2, 0.54, 22],
      [0.03, 0.58, 24],
      [-0.14, 0.61, 26],
    ];
    for (const [x, rOut, count] of stages) {
      addStageRing(rotor, m.blade, { x, rIn: 0.25, rOut, count, cr: 0.085, ct: 0.14, tw: 0.68, sweep: 0.1 });
    }
    for (const [x, rOut, count] of [
      [0.115, 0.56, 28],
      [-0.055, 0.59, 30],
      [-0.23, 0.6, 30],
    ]) {
      addStageRing(mod.group, m.stator, { x, rIn: 0.26, rOut, count, cr: 0.07, ct: 0.11, tw: -0.35, sweep: -0.04 });
    }
    ghostRing(mod.group, 0.27, 0.64, m.ghostLine, 0.013);
    ghostRing(mod.group, -0.28, 0.65, m.ghostLine, 0.013);
    // faint casing between rings
    const casing = latheX(
      [
        [0.27, 0.63],
        [0.0, 0.66],
        [-0.28, 0.65],
      ],
      m.ghost,
      44
    );
    mod.group.add(casing);
    addRotor(mod, rotor, 1.6);
  }

  // ---- 03 High-pressure compressor ---------------------------------------
  {
    const mod = addModule('hpc', 0.82);
    const drum = latheX(
      [
        [0.24, 0.1],
        [0.26, 0.07],
        [0.29, 0.02],
        [0.31, -0.06],
        [0.33, -0.2],
        [0.34, -0.37],
      ],
      m.steel,
      36
    );
    mod.group.add(drum);
    const rotor = new THREE.Group();
    mod.group.add(rotor);
    const xs = [0.31, 0.2, 0.09, -0.02, -0.13, -0.24, -0.35];
    xs.forEach((x, i) => {
      const rOut = lerp(0.56, 0.4, i / 6);
      const count = 20 + i * 2;
      addStageRing(rotor, m.blade, {
        x,
        rIn: lerp(0.245, 0.325, i / 6),
        rOut,
        count,
        cr: lerp(0.085, 0.057, i / 6),
        ct: lerp(0.125, 0.083, i / 6),
        tw: lerp(0.68, 0.52, i / 6),
        sweep: 0.085,
      });
      if (i < xs.length - 1) {
        addStageRing(mod.group, m.stator, {
          x: x - 0.055,
          rIn: lerp(0.25, 0.33, (i + 0.5) / 6),
          rOut: lerp(0.54, 0.405, (i + 0.5) / 6),
          count: count + 6,
          cr: 0.055,
          ct: 0.085,
          tw: -0.34,
          sweep: -0.035,
        });
      }
    });
    ghostRing(mod.group, 0.37, 0.63, m.ghostLine, 0.014);
    ghostRing(mod.group, -0.41, 0.51, m.ghostLine, 0.013);
    const casing = latheX(
      [
        [0.37, 0.63],
        [0.0, 0.56],
        [-0.41, 0.51],
      ],
      m.ghost,
      44
    );
    mod.group.add(casing);
    addRotor(mod, rotor, 2.7);
  }

  // ---- 04 Annular combustor ----------------------------------------------
  {
    const mod = addModule('combustor', 0.86);
    const linerOuter = new THREE.Mesh(new THREE.TorusGeometry(0.445, 0.1, 14, 56), m.liner);
    linerOuter.rotation.y = Math.PI / 2;
    mod.group.add(linerOuter);
    const flame = new THREE.Mesh(new THREE.TorusGeometry(0.385, 0.088, 14, 56), m.hot);
    flame.rotation.y = Math.PI / 2;
    flame.position.x = 0.0;
    mod.group.add(flame);
    const flameInner = new THREE.Mesh(new THREE.TorusGeometry(0.275, 0.04, 10, 44), m.hot);
    flameInner.rotation.y = Math.PI / 2;
    mod.group.add(flameInner);
    // outer pressure case
    const caseShell = latheX(
      [
        [0.27, 0.54],
        [0.02, 0.58],
        [-0.27, 0.54],
      ],
      m.liner,
      44
    );
    caseShell.scale.x = 1;
    mod.group.add(caseShell);
    ghostRing(mod.group, 0.27, 0.55, m.ghostLine, 0.015);
    ghostRing(mod.group, -0.27, 0.55, m.ghostLine, 0.015);
    // 16 fuel nozzles / swirlers around the dome
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.035, 0.18, 8), m.steel);
      stem.position.set(0.23, Math.cos(a) * 0.47, Math.sin(a) * 0.47);
      stem.rotation.x = Math.PI / 2;
      stem.rotation.z = a;
      mod.group.add(stem);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), m.hot);
      tip.position.set(0.15, Math.cos(a) * 0.46, Math.sin(a) * 0.46);
      mod.group.add(tip);
    }
    const lights = [];
    for (const z of [0.24, -0.24]) {
      const sm = new THREE.SpriteMaterial({
        map: glowTex,
        color: 0xff7f32,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      const sp = new THREE.Sprite(sm);
      sp.position.set(0.05, 0.02, z);
      sp.scale.set(1.45, 1.45, 1);
      mod.group.add(sp);
      lights.push(sm);
    }
    mod.glowSprites = lights;
    mod.flame = flame;
    mod.flameInner = flameInner;
  }

  // ---- 05 High-pressure turbine ------------------------------------------
  {
    const mod = addModule('hpt', 0.8);
    const hub = latheX(
      [
        [0.3, 0.13],
        [0.33, 0.08],
        [0.34, 0.0],
        [0.33, -0.13],
      ],
      m.dark,
      32
    );
    mod.group.add(hub);
    const rotor = new THREE.Group();
    mod.group.add(rotor);
    for (const [x, rOut, count] of [
      [0.1, 0.49, 28],
      [-0.08, 0.52, 32],
    ]) {
      addStageRing(rotor, m.heat, { x, rIn: 0.3, rOut, count, cr: 0.085, ct: 0.12, tw: 0.62, sweep: -0.1 });
    }
    for (const [x, rOut, count] of [
      [0.02, 0.49, 32],
      [-0.16, 0.52, 34],
    ]) {
      addStageRing(mod.group, m.stator, { x, rIn: 0.31, rOut, count, cr: 0.06, ct: 0.09, tw: -0.5, sweep: 0.045 });
    }
    ghostRing(mod.group, 0.2, 0.56, m.ghostLine, 0.015);
    ghostRing(mod.group, -0.24, 0.58, m.ghostLine, 0.015);
    const casing = latheX(
      [
        [0.2, 0.56],
        [0, 0.6],
        [-0.24, 0.58],
      ],
      m.ghost,
      44
    );
    mod.group.add(casing);
    addRotor(mod, rotor, 3.4);
  }

  // ---- 06 Low-pressure turbine -------------------------------------------
  {
    const mod = addModule('lpt', 0.9);
    const hub = latheX(
      [
        [0.34, 0.34],
        [0.35, 0.12],
        [0.36, -0.1],
        [0.36, -0.28],
      ],
      m.dark,
      36
    );
    mod.group.add(hub);
    const rotor = new THREE.Group();
    mod.group.add(rotor);
    const lpt = [
      [0.28, 0.57, 34],
      [0.12, 0.6, 36],
      [-0.04, 0.63, 38],
      [-0.2, 0.66, 40],
    ];
    for (const [x, rOut, count] of lpt) {
      addStageRing(rotor, m.turbine, {
        x,
        rIn: 0.35,
        rOut,
        count,
        cr: 0.09,
        ct: 0.13,
        tw: 0.64,
        sweep: -0.12,
      });
    }
    for (const [x, rOut] of [
      [0.2, 0.585],
      [0.04, 0.615],
      [-0.12, 0.645],
      [-0.28, 0.665],
    ]) {
      addStageRing(mod.group, m.stator, {
        x,
        rIn: 0.355,
        rOut,
        count: 42,
        cr: 0.055,
        ct: 0.085,
        tw: -0.52,
        sweep: 0.05,
      });
    }
    ghostRing(mod.group, 0.38, 0.67, m.ghostLine, 0.015);
    ghostRing(mod.group, -0.38, 0.7, m.ghostLine, 0.015);
    const casing = latheX(
      [
        [0.38, 0.67],
        [0, 0.72],
        [-0.38, 0.7],
      ],
      m.ghost,
      48
    );
    mod.group.add(casing);
    addRotor(mod, rotor, 1.85);
  }

  // ---- 07 Exhaust nozzle & tail plug -------------------------------------
  {
    const mod = addModule('exhaust', 1.04);
    const plug = latheX(
      [
        [0.46, 0.63],
        [0.2, 0.61],
        [-0.12, 0.55],
        [-0.4, 0.46],
        [-0.64, 0.25],
        [-0.88, 0.025],
      ],
      m.heat,
      56
    );
    mod.group.add(plug);
    const cowlOuter = latheX(
      [
        [0.62, 1.17],
        [0.34, 1.09],
        [0.0, 0.99],
        [-0.36, 0.85],
      ],
      m.ghost,
      64
    );
    mod.group.add(cowlOuter);
    ghostRing(mod.group, 0.62, 1.18, m.ghostLine, 0.018);
    ghostRing(mod.group, 0.02, 1.0, m.ghostLine, 0.014);
    ghostRing(mod.group, -0.36, 0.86, m.ghostLine, 0.014);
    // outer hot nozzle ring
    const nozzleRing = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.035, 10, 56), m.heat);
    nozzleRing.rotation.y = Math.PI / 2;
    nozzleRing.position.x = 0.42;
    mod.group.add(nozzleRing);
  }

  // ---- Continuous shafts through the exploded modules --------------------
  root.add(rodBetween(new THREE.Vector3(-1.42, 0, 0), new THREE.Vector3(2.04, 0, 0), 0.05, m.chrome, 14));
  root.add(rodBetween(new THREE.Vector3(-0.36, 0, 0), new THREE.Vector3(1.02, 0, 0), 0.093, m.steel, 16));
  const shaftRingA = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.028, 8, 28), m.gold);
  shaftRingA.rotation.y = Math.PI / 2;
  shaftRingA.position.x = 0.92;
  root.add(shaftRingA);
  const shaftRingB = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.028, 8, 28), m.gold);
  shaftRingB.rotation.y = Math.PI / 2;
  shaftRingB.position.x = -0.3;
  root.add(shaftRingB);

  // ---- Bypass + core airflow particles -----------------------------------
  const FLOW_COUNT = 180;
  const flowPositions = new Float32Array(FLOW_COUNT * 3);
  const flowColors = new Float32Array(FLOW_COUNT * 3);
  const flowData = [];
  for (let i = 0; i < FLOW_COUNT; i++) {
    const bypass = i < 92;
    flowData.push({
      bypass,
      t: Math.random(),
      speed: lerp(0.17, 0.29, Math.random()),
      angle: Math.random() * Math.PI * 2,
      radius: bypass ? lerp(0.8, 0.97, Math.random()) : 1,
      jitter: (Math.random() - 0.5) * 0.07,
    });
  }
  const flowGeo = new THREE.BufferGeometry();
  flowGeo.setAttribute('position', new THREE.BufferAttribute(flowPositions, 3));
  flowGeo.setAttribute('color', new THREE.BufferAttribute(flowColors, 3));
  const flowMat = new THREE.PointsMaterial({
    size: 0.055,
    sizeAttenuation: true,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
  const flow = new THREE.Points(flowGeo, flowMat);
  flow.name = 'airflow-particles';
  flow.frustumCulled = false;
  root.add(flow);
  let airflowOn = true;

  const updateFlow = (dt) => {
    for (let i = 0; i < FLOW_COUNT; i++) {
      const p = flowData[i];
      p.t = (p.t + dt * p.speed * (playing ? 1 : 0.08)) % 1;
      const s = p.bypass ? lerp(0.42, 3.48, p.t) : lerp(0.62, 4.42, p.t);
      const a = p.angle + s * 0.48;
      let r;
      if (p.bypass) {
        r = p.radius + 0.035 * Math.sin(p.t * Math.PI * 2);
      } else {
        r = coreRadius(s) + p.jitter;
      }
      const i3 = i * 3;
      flowPositions[i3] = 2.45 - s;
      flowPositions[i3 + 1] = Math.cos(a) * r;
      flowPositions[i3 + 2] = Math.sin(a) * r;
      let cr;
      let cg;
      let cb;
      if (p.bypass) {
        cr = 0.28;
        cg = 0.86;
        cb = 0.92;
      } else if (s < 1.9) {
        cr = 0.35;
        cg = 0.8;
        cb = 0.88;
      } else if (s < 2.75) {
        const k = clamp((s - 1.9) / 0.85);
        cr = lerp(0.42, 1.0, k);
        cg = lerp(0.82, 0.45, k);
        cb = lerp(0.86, 0.19, k);
      } else {
        const k = clamp((s - 2.75) / 1.67);
        cr = lerp(1.0, 0.95, k);
        cg = lerp(0.45, 0.34, k);
        cb = lerp(0.19, 0.3, k);
      }
      flowColors[i3] = cr;
      flowColors[i3 + 1] = cg;
      flowColors[i3 + 2] = cb;
    }
    flowGeo.attributes.position.needsUpdate = true;
    flowGeo.attributes.color.needsUpdate = true;
  };
  updateFlow(0.016);

  // warm point light inside the combustor
  const glowLight = new THREE.PointLight(0xff8137, 5.5, 7.5, 2);
  glowLight.position.set(0.1, 0, 0);
  root.add(glowLight);

  function setExploded(value) {
    explodeTarget = value ? 1 : 0;
  }
  function setPlaying(value) {
    playing = Boolean(value);
  }
  function setAirflow(value) {
    airflowOn = Boolean(value);
    flow.visible = airflowOn;
  }
  function selectModule(id) {
    if (!modules.has(id)) return;
    selectedId = id;
    for (const [mid, mod] of modules) mod.highlight.visible = mid === id;
  }
  function update(dt, t) {
    time = t;
    explode += (explodeTarget - explode) * (1 - Math.pow(0.001, dt * 2.05));
    if (Math.abs(explodeTarget - explode) < 0.001) explode = explodeTarget;
    const gap = 0.4 * smooth(clamp(explode));
    for (const mod of modules.values()) {
      mod.group.position.x = mod.baseX + mod.gapK * gap;
      if (mod.highlight.visible) {
        mod.highlight.material.opacity = 0.55 + 0.25 * Math.sin(t * 3.2);
        mod.highlight.rotation.x = t * 0.45;
      }
    }
    const spinFactor = playing ? (selectedId === 'combustor' ? 0.5 : 1) : 0;
    for (const r of rotors) r.object.rotation.x -= r.speed * spinFactor * dt;
    // combustor animation
    const pulse = 0.86 + 0.08 * Math.sin(t * 11.0) + 0.045 * Math.sin(t * 23.0 + 1.1);
    m.hot.emissiveIntensity = 3.8 * pulse;
    glowLight.intensity = 5.2 * pulse;
    for (const mod of modules.values()) {
      if (mod.glowSprites) {
        for (const sm of mod.glowSprites) sm.opacity = 0.4 * pulse;
      }
    }
    updateFlow(dt);
  }

  selectModule('fan');
  // place modules at the initial exploded spacing
  for (const mod of modules.values()) mod.group.position.x = mod.baseX + mod.gapK * 0.4;

  return {
    root,
    modules,
    selectModule,
    setExploded,
    setPlaying,
    setAirflow,
    update,
    getExploded: () => explodeTarget,
    getPlaying: () => playing,
    getAirflow: () => airflowOn,
    getSelected: () => selectedId,
    materials: m,
  };
}
