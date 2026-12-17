// Public-source C919 reference data and UI copy.
// Dimensions: COMAC C919 RSOI / Airport Planning references (metric, rounded as published).

export const SPECS = [
  { value: '38.90', unit: 'm', label: 'Overall length', zh: '机长' },
  { value: '35.80', unit: 'm', label: 'Wingspan', zh: '翼展' },
  { value: '11.95', unit: 'm', label: 'Tail height', zh: '全机高' },
  { value: '4,075–5,555', unit: 'km', label: 'Range · STD / ER', zh: '航程' },
];

export const LIVERIES = [
  {
    id: 'comac',
    index: '01',
    name: 'COMAC Prototype',
    zh: '商飞原型',
    note: 'B-001A · 2017',
    accent: '#13a592',
    swatch: 'linear-gradient(135deg,#0f8c83 0%,#0b6f9d 46%,#eef4f5 47%,#eef4f5 100%)',
  },
  {
    id: 'chinaEastern',
    index: '02',
    name: 'China Eastern',
    zh: '中国东方航空',
    note: 'B-919A · 2022',
    accent: '#2f6fb5',
    swatch: 'linear-gradient(135deg,#d32236 0%,#d32236 21%,#1f5194 22%,#1f5194 43%,#f3f6f7 44%,#f3f6f7 100%)',
  },
  {
    id: 'brocade',
    index: '03',
    name: 'Cloud Brocade',
    zh: '云锦',
    note: 'Concept livery',
    accent: '#e2b36a',
    swatch: 'linear-gradient(135deg,#09263d 0%,#0e4d62 45%,#e3b369 46%,#e3b369 60%,#12364e 61%,#09263d 100%)',
  },
];

export const CAMERA_PRESETS = [
  {
    id: 'overview',
    label: 'Overview',
    zh: '全景',
    key: '1',
    icon: 'overview',
    pos: [51.5, 17.8, 50.4],
    target: [0.5, 4.3, 0],
  },
  {
    id: 'profile',
    label: 'Profile',
    zh: '侧视',
    key: '2',
    icon: 'profile',
    pos: [0.5, 6.8, 87.5],
    target: [0, 4.6, 0],
  },
  {
    id: 'planform',
    label: 'Planform',
    zh: '俯视',
    key: '3',
    icon: 'planform',
    pos: [0.07, 79, 0.07],
    target: [0, 4.0, 0],
  },
  {
    id: 'nose',
    label: 'Flight deck',
    zh: '机头',
    key: '4',
    icon: 'nose',
    pos: [29.5, 8.2, 14],
    target: [12.0, 4.8, 0],
  },
  {
    id: 'tail',
    label: 'Empennage',
    zh: '尾翼',
    key: '5',
    icon: 'tail',
    pos: [-35, 12.5, 24],
    target: [-11.5, 5.8, 0],
  },
  {
    id: 'low',
    label: 'Gear view',
    zh: '起落架',
    key: '6',
    icon: 'low',
    pos: [34, 4.7, 27.5],
    target: [4.2, 3.4, 0],
  },
];

export const HOTSPOTS = [
  {
    id: 'leap',
    num: '01',
    short: 'LEAP-1C',
    kicker: 'PROPULSION · 动力',
    title: 'LEAP-1C turbofan',
    zh: 'LEAP-1C 涡轮风扇发动机',
    body:
      'Two CFM LEAP-1C high-bypass engines hang beneath the C919’s wings. Each turns a 78-inch fan inside a 2.5 m-diameter, 5.2 m-long integrated nacelle and is rated to 31,000 lbf take-off thrust — modern propulsion at the heart of the aircraft’s efficiency story.',
    facts: ['31,000 lbf · max thrust', '78 in fan', '2 × underwing'],
    anchor: [5.4, 2.85, 7.05],
    view: {
      pos: [24.5, 7.6, 21.5],
      target: [5.2, 2.85, 5.7],
    },
  },
  {
    id: 'winglet',
    num: '02',
    short: 'Winglet',
    kicker: 'AERODYNAMICS · 气动',
    title: 'Blended winglet',
    zh: '融合式翼梢小翼',
    body:
      'A blended tip curls smoothly up and out of the supercritical wing, softening the tip vortex. It is lower and more gently canted than the A320neo’s sharklet, and takes the span to 35.80 m from tip to tip.',
    facts: ['35.80 m span', 'Supercritical wing', 'Blended tip'],
    anchor: [-2.75, 4.95, 17.2],
    view: {
      pos: [-13.5, 9.4, 32.5],
      target: [-2.8, 4.9, 17.0],
    },
  },
  {
    id: 'cockpit',
    num: '03',
    short: 'Flight deck',
    kicker: 'FLIGHT DECK · 驾驶舱',
    title: 'Quiet-dark flight deck',
    zh: '静暗驾驶舱',
    body:
      'The modern flight deck pairs integrated sidestick controllers with five 15.4-inch high-resolution displays. A considered “quiet-dark” design is intended to keep pilot workload low.',
    facts: ['5 × 15.4 in displays', 'Sidestick', 'Quiet-dark design'],
    anchor: [16.8, 5.2, 1.02],
    view: {
      pos: [30.5, 8.4, 13.5],
      target: [15.6, 4.75, 0],
    },
  },
  {
    id: 'gear',
    num: '04',
    short: 'Landing gear',
    kicker: 'UNDERCARRIAGE · 起落架',
    title: 'Retractable tricycle gear',
    zh: '可收放前三点式起落架',
    body:
      'A twin-wheel nose unit and four-wheel main bogies carry the C919 on the ground. COMAC’s public dimensions list a 7.62 m main-wheel track and a 13.47 m wheelbase.',
    facts: ['7.62 m main track', '13.47 m wheelbase', 'Retractable tricycle'],
    anchor: [14.17, 0.8, 0.56],
    view: {
      pos: [27.5, 4.9, 21],
      target: [7.2, 2.25, 0],
    },
  },
  {
    id: 'cabin',
    num: '05',
    short: 'Cabin',
    kicker: 'PASSENGER CABIN · 客舱',
    title: 'Single-aisle, six abreast',
    zh: '单通道 3-3 客舱',
    body:
      'The C919 is offered with 158–192 seats across several layouts, typically six abreast in economy. Standard-range and extended-range versions are designed for 4,075 km and 5,555 km respectively.',
    facts: ['158–192 seats', '3–3 economy', '4,075–5,555 km'],
    anchor: [9.55, 4.82, 1.85],
    view: {
      pos: [24, 8.7, 20],
      target: [8.6, 4.5, 0.8],
    },
  },
  {
    id: 'wing',
    num: '06',
    short: 'Main wing',
    kicker: 'HIGH-LIFT SYSTEM · 机翼',
    title: 'Supercritical main wing',
    zh: '超临界机翼',
    body:
      'A low-drag supercritical airfoil, swept 25° at the quarter chord and about 129 m² in area, works with leading-edge slats and trailing-edge flaps. A trailing-edge kink just outboard of each engine deepens the inboard wing for the main gear and flaps.',
    facts: ['129 m² wing', '25° sweep', 'Supercritical airfoil'],
    anchor: [2.35, 4.05, 9.0],
    view: {
      pos: [18, 11.8, 25],
      target: [1.0, 4.1, 6.0],
    },
  },
];

export const ABOUT_SOURCES = [
  {
    label: 'COMAC · C919 Ramp Servicing Operations Information (RSOI)',
    url: 'http://www.comac.cc/fujian/c919rsoi.pdf',
  },
  {
    label: 'COMAC · C919 Aeroplane Characteristics for Airport Planning (ACAP)',
    url: 'http://www.comac.cc/fujian/c919acap_cn.pdf',
  },
  {
    label: 'CFM International · The LEAP engine family',
    url: 'https://www.cfmaeroengines.com/leap',
  },
  {
    label: 'COMAC · C919 Airport Operations Guide',
    url: 'http://www.comac.cc/fujian/C919zhinan.pdf',
  },
];

// Interactive LEAP-1C Engine Lab modules. Stage counts describe the simplified
// demonstration model rather than a manufacturing bill of materials.
export const ENGINE_MODULES = [
  {
    id: 'fan',
    num: '01',
    short: 'Fan',
    title: 'Fan & spinner',
    zh: '风扇与整流锥',
    body:
      'Wide-chord fan blades pull air into the engine. Most of that air bypasses the core to make thrust; the remainder is swallowed by the compressor. The spinner’s spiral gives the rotation a visible reference.',
    facts: ['78 in · fan diameter', 'Bypass ratio ≈ 11:1', '20 blades on this model'],
  },
  {
    id: 'booster',
    num: '02',
    short: 'Booster',
    title: 'Booster / LP compressor',
    zh: '增压级 / 低压压气机',
    body:
      'Three booster stages give the core air its first pressure rise. They turn with the fan on the low-pressure spool, driven from the rear by the low-pressure turbine.',
    facts: ['3 stages', 'LP spool', 'Feeds the HP compressor'],
  },
  {
    id: 'hpc',
    num: '03',
    short: 'HP comp',
    title: 'High-pressure compressor',
    zh: '高压压气机',
    body:
      'Alternating rotor and stator rows squeeze the core air further, raising its pressure and temperature before combustion. The HPC has its own high-pressure spool and turns faster than the fan.',
    facts: ['7 rows shown', 'HP spool', 'Driven by the HPT'],
  },
  {
    id: 'combustor',
    num: '04',
    short: 'Combustor',
    title: 'Annular combustor',
    zh: '环形燃烧室',
    body:
      'Fuel nozzles spray atomised fuel into the annular chamber, where it burns continuously. The hot gas leaving the combustor is the energy source for both turbines — and, through them, the fan and compressors.',
    facts: ['16 fuel nozzles', 'Continuous combustion', 'Hottest gas path'],
  },
  {
    id: 'hpt',
    num: '05',
    short: 'HP turb',
    title: 'High-pressure turbine',
    zh: '高压涡轮',
    body:
      'The first turbine stages sit immediately behind the combustor and extract energy from the hottest gas. Through the outer HP shaft they drive the high-pressure compressor at the front of the core.',
    facts: ['2 stages shown', 'HP spool', 'Turns the HPC'],
  },
  {
    id: 'lpt',
    num: '06',
    short: 'LP turb',
    title: 'Low-pressure turbine',
    zh: '低压涡轮',
    body:
      'A larger multi-stage turbine takes the remaining energy from the gas and turns the inner LP shaft. That shaft runs all the way forward to drive the booster and the big fan.',
    facts: ['4 stages shown', 'LP spool', 'Drives fan + booster'],
  },
  {
    id: 'exhaust',
    num: '07',
    short: 'Exhaust',
    title: 'Exhaust & bypass duct',
    zh: '尾喷管与涵道',
    body:
      'Core gas leaves through the central exhaust nozzle, while the fan air that bypassed the core leaves around it. The combination of both streams produces the engine’s thrust.',
    facts: ['Core nozzle + plug', 'Bypass stream', 'Two-stream exhaust'],
  },
];
