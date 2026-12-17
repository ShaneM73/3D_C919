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
    // low and nearly head-on: nose leg in front, both main legs between the nacelles
    pos: [37, 3.0, 5.2],
    target: [4, 1.9, 0],
  },
  {
    // not an outside camera: jumps into the captain's seat (interior mode)
    id: 'pilot',
    label: 'Pilot view',
    zh: '飞行员视角',
    key: '7',
    icon: 'pilot',
    interiorZone: 'pilot',
    pos: [17.27, 4.72, -0.53],
    target: [17.48, 4.675, -0.483],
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
    anchor: [17.05, 4.72, 1.44],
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
      'A twin-wheel nose leg that retracts forward and two twin-wheel main legs that swing inboard into the belly carry the C919. COMAC’s public dimensions list a 7.62 m main-wheel track and a 13.47 m wheelbase. Press G to watch the doors, braces and actuators cycle.',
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

// ---------------------------------------------------------------------------
// Interior: cabin layouts and flight-deck zones
// ---------------------------------------------------------------------------
// Layouts from COMAC's C919 cabin-layout slide (ICAO APAC AOP/SG/8, 2024).
// The 164-seat two-class layout is the one China Eastern took on the first
// delivered aircraft (8 business + 156 economy).

export const CABIN_CONFIGS = [
  {
    id: 'c158',
    label: '158',
    name: '158 · two-class',
    business: { rows: 2, pitch: 38 },
    economy: { rows: 25, pitch: 32 },
  },
  {
    id: 'c164',
    label: '164',
    name: '164 · two-class (China Eastern)',
    business: { rows: 2, pitch: 41 },
    economy: { rows: 26, pitch: 30 },
  },
  {
    id: 'c168',
    label: '168',
    name: '168 · single-class',
    business: null,
    economy: { rows: 28, pitch: 32 },
  },
  {
    id: 'c174',
    label: '174',
    name: '174 · single-class',
    business: null,
    economy: { rows: 29, pitch: 30 },
  },
];

export const DEFAULT_CABIN_CONFIG = 'c164';

// Each zone has a tag anchor and a camera pose (aircraft metres). `deck`
// zones view from inside the closed flight deck; cabin zones open the crown.
export const INTERIOR_ZONES = [
  {
    id: 'layout',
    group: 'cabin',
    num: 'C1',
    short: 'Layout',
    kicker: 'CABIN · 客舱布局',
    title: 'Cabin layout',
    zh: '客舱座位布局',
    body: '',
    facts: [],
    anchor: [1.0, 4.95, 0],
    view: { pos: [-9.5, 31, 15.5], target: [1.4, 3.4, 0] },
  },
  {
    id: 'front',
    group: 'cabin',
    num: 'C2',
    short: 'Forward',
    kicker: 'FORWARD CABIN · 前舱',
    title: 'Forward galley & business',
    zh: '前厨房与公务舱',
    body:
      'Behind the flight-deck door are the forward galley on the right, a lavatory on the left and the L1/R1 doors. In two-class layouts business class follows, 2-2 with wide armrests; China Eastern’s cradle-style seats recline to about 120°.',
    facts: ['2-2 business', '38–41 in pitch', 'Galley + lavatory'],
    anchor: [15.0, 4.7, -1.1],
    view: { pos: [8.4, 9.6, 6.6], target: [14.3, 3.7, 0] },
  },
  {
    id: 'economy',
    group: 'cabin',
    num: 'C3',
    short: 'Economy',
    kicker: 'MAIN CABIN · 经济舱',
    title: 'Six-abreast economy',
    zh: '3-3 经济舱',
    body:
      'Six abreast, 3-3, either side of one aisle. The cabin is about 3.9 m wide and 2.25 m high, and COMAC used the extra width to make the middle seat about 18.5 in (47 cm) wide — half an inch more than on other single-aisles.',
    facts: ['3-3 seating', '18.5 in middle seat', '30–32 in pitch'],
    anchor: [5.4, 4.3, 1.55],
    view: { pos: [-1.6, 8.2, 4.8], target: [5.0, 3.4, 0] },
  },
  {
    id: 'exits',
    group: 'cabin',
    num: 'C4',
    short: 'Exits',
    kicker: 'DOORS & EXITS · 舱门与应急出口',
    title: 'Doors & overwing exits',
    zh: '登机门与翼上应急出口',
    body:
      'Two floor-level doors on each side — L1/R1 forward and L2/R2 aft, each with an evacuation slide — and two upward-hinging overwing emergency exits per side over the wing box. The rows beside the overwing exits are spaced wider to keep the escape path clear.',
    facts: ['4 doors', '4 overwing exits', 'Slides at doors'],
    anchor: [3.63, 4.6, 1.85],
    view: { pos: [3.63, 8.5, -5.4], target: [3.63, 3.6, 1.3] },
  },
  {
    id: 'aft',
    group: 'cabin',
    num: 'C5',
    short: 'Aft',
    kicker: 'AFT CABIN · 后舱',
    title: 'Aft galley & lavatories',
    zh: '后厨房与洗手间',
    body:
      'Two lavatories sit just forward of the L2/R2 doors and the aft galley runs across the narrowing tail behind them, ahead of the rear pressure bulkhead. With the forward one, the cabin has three lavatories.',
    facts: ['3 lavatories', 'Aft galley', 'L2 / R2 doors'],
    anchor: [-10.4, 4.8, 1.1],
    view: { pos: [-4.6, 8.8, 4.8], target: [-10.8, 3.5, 0] },
  },
  {
    id: 'deck',
    group: 'deck',
    num: 'F1',
    short: 'Flight deck',
    kicker: 'FLIGHT DECK · 驾驶舱',
    title: 'Two-crew flight deck',
    zh: '双人制驾驶舱',
    body:
      'Two pilots sit behind four large panes — a broad windshield and a side window each — instead of the usual six. The lining is warm grey, the seats tan leather under sheepskin covers. Fly-by-wire side-sticks, five 15.4-inch displays and a “quiet-dark” philosophy keep the deck uncluttered. The seats are shown slid back on their rails, as they are parked for boarding.',
    facts: ['2 crew + observer', '4-pane windshield', 'Fly-by-wire'],
    anchor: [18.3, 4.72, 0],
    fov: 92,
    fovPortrait: 100,
    view: { pos: [16.92, 5.0, 0], target: [18.0, 4.42, 0] },
  },
  {
    id: 'pilot',
    group: 'deck',
    num: 'F2',
    short: 'Pilot view',
    kicker: 'CAPTAIN’S SEAT · 机长视角',
    title: 'The captain’s view',
    zh: '左座飞行员视角',
    body:
      'The view from the left seat at the design eye point: about 15° of downward vision over the nose, the primary flight display straight ahead, the flight control panel a hand’s reach away on the glareshield and the side-stick under the left hand. Drag to look around; switch to Flight to put sky beyond the windshield.',
    facts: ['Design eye point', '≈15° over the nose', 'Drag to look around'],
    anchor: [17.6, 4.3, -1.3],
    fov: 74,
    fovPortrait: 92,
    view: { pos: [17.27, 4.72, -0.53], target: [17.48, 4.675, -0.483] },
  },
  {
    id: 'panel',
    group: 'deck',
    num: 'F3',
    short: 'Displays',
    kicker: 'MAIN PANEL · 主仪表板',
    title: 'Five displays in a T',
    zh: '5 块显示器 T 型布局',
    body:
      'Five 15.4-inch landscape LCDs form a T. Each outer screen pairs a primary flight display with an information window; the inner pair show engine and system data and the navigation map; the fifth, low in the centre between two multifunction keyboards, carries checklists and the flight plan. Between the inner screens sit the standby instrument and the landing-gear lever.',
    facts: ['5 × 15.4 in LCD', 'T layout', 'Standby + gear lever'],
    anchor: [17.99, 4.4, -0.6],
    fov: 62,
    fovPortrait: 86,
    view: { pos: [17.3, 4.6, 0], target: [18.0, 4.24, 0] },
  },
  {
    id: 'glareshield',
    group: 'deck',
    num: 'F4',
    short: 'Glareshield',
    kicker: 'GLARESHIELD · 遮光板',
    title: 'Glareshield controls',
    zh: '遮光板控制面板',
    body:
      'Set into the face of the glareshield: the flight control panel for autopilot and autothrust in the centre (speed, heading, altitude, vertical speed), a display control panel with the baro setting for each pilot, and master warning and caution lights towards each end.',
    facts: ['Flight control panel', 'Display control panels', 'Master warning / caution'],
    anchor: [17.86, 4.56, 0],
    fov: 58,
    fovPortrait: 84,
    view: { pos: [17.4, 4.62, 0.06], target: [17.92, 4.47, 0] },
  },
  {
    id: 'overhead',
    group: 'deck',
    num: 'F5',
    short: 'Overhead',
    kicker: 'OVERHEAD PANEL · 顶板',
    title: 'Overhead panel',
    zh: '顶部控制板',
    body:
      'Fuel, electrical, hydraulic, bleed-air and anti-ice systems are drawn as white flow lines joining square push-buttons, with red guarded switches for fire and emergency functions and ivory paddle switches for lights and signs along the forward edge. In the “quiet-dark” scheme nothing is lit when every system is normal.',
    facts: ['System synoptic layout', 'Quiet-dark', 'Guarded fire switches'],
    anchor: [17.3, 5.2, 0],
    fov: 72,
    fovPortrait: 92,
    view: { pos: [17.06, 4.5, 0], target: [17.3, 5.2, 0] },
  },
  {
    id: 'pedestal',
    group: 'deck',
    num: 'F6',
    short: 'Pedestal',
    kicker: 'CENTRE PEDESTAL · 中央操纵台',
    title: 'Centre pedestal',
    zh: '中央操纵台',
    body:
      'From the front: the two thrust levers between the radio tuning panels, then the speedbrake lever, engine start selectors and the flap lever, the audio panels and trim switches, and aft of those the reversionary controls, a third radio, the parking brake, cockpit-door and ram-air-turbine switches.',
    facts: ['2 thrust levers', 'Flaps · speedbrake', 'Park brake · RAT'],
    anchor: [17.45, 4.3, 0],
    fov: 64,
    fovPortrait: 88,
    view: { pos: [16.92, 4.88, 0], target: [17.22, 4.03, 0] },
  },
  {
    id: 'sidestick',
    group: 'deck',
    num: 'F7',
    short: 'Side-stick',
    kicker: 'SIDE CONSOLES · 侧操纵台',
    title: 'Side-sticks & EFB',
    zh: '侧杆与电子飞行包',
    body:
      'A side-stick on each outboard console flies the aircraft through the fly-by-wire system, with the nose-wheel steering tiller beside it. A large electronic flight bag on an arm by each side window holds charts and performance data; the oxygen mask, headset and a cup holder share the console top.',
    facts: ['Side-stick × 2', 'Steering tiller', 'EFB'],
    anchor: [17.64, 4.4, -1.1],
    fov: 64,
    fovPortrait: 88,
    view: { pos: [17.18, 4.82, -0.5], target: [17.66, 4.22, -1.05] },
  },
];
