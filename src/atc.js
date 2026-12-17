import { KT, FT, wrapPi, vSpeeds, readouts, ilsDeviation } from './flight-model.js';

// ---------------------------------------------------------------------------
// Tower script for the simulator: one left-hand circuit from runway 36 at a
// made-up airfield, flown on radar headings so every instruction is a single
// number to fly. Pure logic — the app decides how to show and speak it.
//
// The phraseology follows standard ICAO radiotelephony in simplified form.
// The airfield, its tower and the flight numbers used on the radio are
// fictional and for training the app's own exercise only.
// ---------------------------------------------------------------------------

const DEG = Math.PI / 180;

export const AIRPORT = {
  name: 'Yunjin',
  zh: '云锦机场',
  tower: 'Yunjin Tower',
  qnh: 1013,
  runway: { name: '36', psi: 0, x0: 0, x1: 3400, halfWidth: 22.5 },
};

export const CALLSIGNS = {
  comac: { text: 'COMAC 919', speech: 'Comac niner one niner' },
  chinaEastern: { text: 'China Eastern 9191', speech: 'China Eastern niner one niner one' },
  brocade: { text: 'Yunjin 1', speech: 'Yunjin one' },
};

// ---- how numbers are said on the radio --------------------------------------
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'niner'];
const digits = (n) => String(n).split('').map((d) => WORDS[Number(d)] ?? d).join(' ');
const thousands = (ft) => {
  const t = Math.floor(ft / 1000);
  const h = Math.round((ft % 1000) / 100);
  return `${t ? `${WORDS[t]} thousand` : ''}${t && h ? ' ' : ''}${h ? `${WORDS[h]} hundred` : ''}`;
};

// ---- terms explained in plain words -----------------------------------------
export const GLOSSARY = {
  cleared: {
    term: 'Cleared for take-off / to land',
    zh: '可以起飞 / 可以落地',
    text: 'The tower’s permission to use the runway. Without the word “cleared” you do not take off or land.',
  },
  qnh: {
    term: 'QNH',
    zh: '修正海压',
    text: 'The air-pressure setting (in hectopascals) that makes the altimeter read height above sea level. 1013 is the standard value.',
  },
  wind: {
    term: 'Wind calm',
    zh: '静风',
    text: 'No wind to speak of. Otherwise the tower gives direction and speed, for example “wind 340 degrees 8 knots”.',
  },
  runway: {
    term: 'Runway 36',
    zh: '36 号跑道',
    text: 'Runways are numbered by compass direction in tens of degrees: 36 points north (360°). The same strip used the other way is runway 18.',
  },
  heading: {
    term: 'Heading',
    zh: '航向',
    text: 'The compass direction the nose points: 360 north, 090 east, 180 south, 270 west. “Turn left heading 270” means bank left until the heading reads 270.',
  },
  units: {
    term: 'Knots, feet, feet per minute',
    zh: '节 / 英尺 / 英尺每分',
    text: 'Speed is in knots (1 kt = 1.852 km/h), height in feet (1,000 ft ≈ 305 m) and climb or descent in feet per minute.',
  },
  vspeeds: {
    term: 'V1 · VR · V2',
    zh: '决断 / 抬轮 / 安全速度',
    text: 'V1: beyond this speed the take-off continues even if an engine fails. VR (“rotate”): pull back to lift the nose. V2: the safe climb speed just after lift-off.',
  },
  thrust: {
    term: 'Thrust set · N1',
    zh: '推力设定 / N1 转速',
    text: 'N1 is the fan speed in percent — the cockpit’s measure of thrust. “Thrust set” confirms take-off thrust has been reached.',
  },
  positive: {
    term: 'Positive rate — gear up',
    zh: '正上升率，收轮',
    text: 'Once the altimeter and vertical speed both show a climb, the wheels are retracted to cut drag.',
  },
  flaps: {
    term: 'Flaps and slats',
    zh: '襟翼与缝翼',
    text: 'Surfaces that extend from the wing to give more lift at low speed. More flap lets you fly slower but adds drag, so they come up in stages as you accelerate.',
  },
  maintain: {
    term: 'Climb / descend and maintain',
    zh: '上升 / 下降并保持',
    text: 'Go to that altitude and stay there until told otherwise.',
  },
  radar: {
    term: 'Radar contact',
    zh: '雷达看到',
    text: 'The controller has identified you on radar and will now steer you with headings.',
  },
  circuit: {
    term: 'Crosswind · downwind · base · final',
    zh: '一边 / 三边 / 四边 / 五边',
    text: 'The legs of the rectangular circuit around a runway: crosswind at 90° after take-off, downwind parallel to the runway in the opposite direction, base at 90° again, final lined up with the runway.',
  },
  ils: {
    term: 'ILS — localizer and glide slope',
    zh: '仪表着陆系统：航向道 / 下滑道',
    text: 'Two radio beams. The localizer marks the runway centreline; the glide slope marks a 3° descent path to the touchdown zone. Keep both diamonds centred and you arrive at the runway.',
  },
  papi: {
    term: 'PAPI',
    zh: '精密进近坡度指示器',
    text: 'Four lights beside the runway. Two red and two white: on the 3° path. More white: too high. More red: too low.',
  },
  vapp: {
    term: 'VAPP · VREF',
    zh: '进近速度 / 基准速度',
    text: 'The approach speed for the landing weight and flap setting — about 138 knots here. Slower risks a stall, faster floats down the runway.',
  },
  flare: {
    term: 'Flare',
    zh: '拉平',
    text: 'In the last 30 feet, raise the nose a couple of degrees and close the thrust levers so the main wheels touch gently.',
  },
  goaround: {
    term: 'Go-around',
    zh: '复飞',
    text: 'Abandoning the landing: full thrust, nose up, climb away and try again. Always an acceptable decision.',
  },
  readback: {
    term: 'Readback',
    zh: '复诵',
    text: 'The pilot repeats every clearance, heading, altitude and speed so the controller can catch a mistake.',
  },
  callouts: {
    term: 'Height call-outs',
    zh: '高度喊话',
    text: 'On final the height above the runway is called out — “one thousand … five hundred … fifty, thirty, twenty, ten” — so the pilot can keep looking outside.',
  },
};

const hdgErr = (s, deg) => Math.abs(wrapPi(s.psi - deg * DEG)) / DEG;

// ---------------------------------------------------------------------------
// The exercise, phase by phase
// ---------------------------------------------------------------------------

function phases(cs, v) {
  const twr = (text, speech) => ({ from: 'TWR', text: `${cs.text}, ${text}`, speech: `${cs.speech}, ${speech}` });
  const you = (text, speech) => ({ from: 'YOU', text: `${text}, ${cs.text}.`, speech: `${speech}, ${cs.speech}.` });
  return [
    {
      id: 'takeoff',
      title: 'Take-off',
      zh: '起飞',
      target: { mode: 'takeoff', hdg: 360, alt: 3000, speed: 210 },
      messages: [
        twr(
          `${AIRPORT.tower}, wind calm, QNH ${AIRPORT.qnh}. Runway 36, cleared for take-off. After departure fly runway heading, climb to 3,000 feet.`,
          `${AIRPORT.tower}, wind calm, Q N H ${digits(AIRPORT.qnh)}. Runway three six, cleared for take-off. After departure fly runway heading, climb to three thousand feet.`
        ),
        you('Cleared for take-off runway 36, runway heading, climb 3,000', 'Cleared for take-off runway three six, runway heading, climb three thousand'),
      ],
      steps: [
        'Flaps 2 for take-off — press ] twice',
        'Hold = to push the thrust levers fully forward',
        'Keep straight on the centreline with , and . (rudder)',
        `At ${v.vr} kt (“Rotate”) hold S or ↓ and raise the nose to about 12°`,
        'When the aircraft is climbing — G to retract the gear',
      ],
      terms: ['cleared', 'runway', 'qnh', 'vspeeds', 'thrust', 'positive'],
      done: (s, r) => s.hasFlown && !s.onGround && r.alt > 1000,
    },
    {
      id: 'crosswind',
      title: 'Climbing turn',
      zh: '一边转弯爬升',
      target: { mode: 'fly', hdg: 270, alt: 3000, speed: 210 },
      messages: [
        twr('radar contact. Turn left heading 270, climb and maintain 3,000 feet.', 'radar contact. Turn left heading two seven zero, climb and maintain three thousand feet.'),
        you('Left heading 270, climb and maintain 3,000', 'Left heading two seven zero, climb and maintain three thousand'),
      ],
      steps: [
        'Hold A or ← to bank left about 25°, then let go — the bank holds',
        'Roll level with D or → as the heading nears 270',
        'Flaps up in stages as speed builds: [ at 170 kt, again at 195 kt',
        'At 3,000 ft lower the nose to about 3° and ease the thrust back (−) to hold 210 kt',
      ],
      terms: ['radar', 'heading', 'maintain', 'flaps', 'units', 'readback'],
      done: (s) => hdgErr(s, 270) < 20 && s.z < -4000,
    },
    {
      id: 'downwind',
      title: 'Downwind',
      zh: '三边',
      target: { mode: 'fly', hdg: 180, alt: 3000, speed: 210 },
      messages: [
        twr('turn left heading 180 for the downwind, maintain 3,000 feet, speed 210 knots.', 'turn left heading one eight zero for the downwind, maintain three thousand feet, speed two one zero knots.'),
        you('Left heading 180, maintain 3,000, speed 210', 'Left heading one eight zero, maintain three thousand, speed two one zero'),
      ],
      steps: [
        'Turn left to 180 — you now fly parallel to the runway, in the opposite direction',
        'Hold 3,000 ft: if the V/S shows a climb or descent, nudge the nose with W / S',
        'Hold 210 kt with small thrust changes (− and =)',
        'The runway passes on your left',
      ],
      terms: ['circuit', 'heading', 'maintain', 'units'],
      done: (s) => hdgErr(s, 180) < 25 && s.x < 0,
    },
    {
      id: 'descend',
      title: 'Descend and slow down',
      zh: '下降减速',
      target: { mode: 'fly', hdg: 180, alt: 2000, speed: 180, flaps: 1 },
      messages: [
        twr('descend and maintain 2,000 feet, reduce speed 180 knots.', 'descend and maintain two thousand feet, reduce speed one eight zero knots.'),
        you('Descend and maintain 2,000, speed 180', 'Descend and maintain two thousand, speed one eight zero'),
      ],
      steps: [
        'Pull the thrust back (hold −) and lower the nose a little: aim for −1,000 ft/min',
        'Below 230 kt press ] for flaps 1 — the extra drag helps you slow down',
        'B opens the speedbrakes if you are still too fast; B again to close them',
        'Level off at 2,000 ft and add thrust to hold 180 kt',
      ],
      terms: ['maintain', 'flaps', 'units'],
      done: (s) => s.x < -13800,
    },
    {
      id: 'base',
      title: 'Base leg',
      zh: '四边',
      target: { mode: 'fly', hdg: 90, alt: 2000, speed: 180, flaps: 2 },
      messages: [
        twr('turn left heading 090, maintain 2,000 feet.', 'turn left heading zero niner zero, maintain two thousand feet.'),
        you('Left heading 090, maintain 2,000', 'Left heading zero niner zero, maintain two thousand'),
      ],
      steps: ['Turn left to heading 090 — the runway is now ahead and to your left', 'Flaps 2 ( ] ), keep 180 kt and 2,000 ft'],
      terms: ['circuit', 'heading'],
      done: (s) => s.z > -3600 && hdgErr(s, 90) < 35,
    },
    {
      id: 'intercept',
      title: 'Intercept the ILS',
      zh: '切入航向道',
      target: { mode: 'land', hdg: 30, alt: 2000, speed: 165, flaps: 2 },
      messages: [
        twr('turn left heading 030, cleared ILS approach runway 36.', 'turn left heading zero three zero, cleared I L S approach runway three six.'),
        you('Left heading 030, cleared ILS runway 36', 'Left heading zero three zero, cleared I L S runway three six'),
      ],
      steps: [
        'Turn left to 030 — a 30° cut towards the runway centreline',
        'Watch the LOC diamond: when it starts to move towards the centre, turn left onto 360',
        'Hold 2,000 ft until the G/S diamond comes down to the centre, then descend at about 700 ft/min',
        'Slow to 165 kt, flaps 3 ( ] )',
      ],
      terms: ['ils', 'heading', 'circuit'],
      done: (s) => Math.abs(s.z) < 320 && hdgErr(s, 360) < 22,
    },
    {
      id: 'final',
      title: 'Final approach and landing',
      zh: '五边进近与着陆',
      target: { mode: 'land', hdg: 360, alt: 0, speed: v.vapp, flaps: 4 },
      messages: [
        twr('wind calm, runway 36, cleared to land.', 'wind calm, runway three six, cleared to land.'),
        you('Cleared to land runway 36', 'Cleared to land runway three six'),
      ],
      steps: [
        'G — gear down. ] — flaps FULL',
        `Slow to ${v.vapp} kt and hold it with small thrust changes`,
        'Keep both diamonds centred; the PAPI lights should show two red, two white',
        'At 30 ft: hold S briefly to raise the nose 2–3° (flare) and hold − to close the thrust',
        'On the runway: let the nose down, hold Space to brake. Not happy? Hold = and climb away (go-around)',
      ],
      terms: ['cleared', 'ils', 'papi', 'vapp', 'flare', 'callouts', 'goaround'],
      done: (s) => s.onGround && s.hasFlown,
    },
    {
      id: 'rollout',
      title: 'Landing roll',
      zh: '着陆滑跑',
      target: { mode: 'land', hdg: 360, alt: 0, speed: 0, flaps: 4 },
      messages: [],
      steps: ['Thrust at idle (hold −)', 'Hold Space to brake', 'Keep straight with , and .'],
      terms: ['flaps'],
      done: (s) => s.onGround && s.v < 15 * KT,
    },
    {
      id: 'done',
      title: 'Flight complete',
      zh: '飞行结束',
      target: { mode: 'land', hdg: 360, alt: 0, speed: 0, flaps: 4 },
      messages: [twr(`welcome to ${AIRPORT.name}, nicely flown. End of exercise.`, `welcome to ${AIRPORT.name}, nicely flown. End of exercise.`)],
      steps: ['Press Backspace to fly again, or Esc to leave the simulator'],
      terms: [],
      done: () => false,
    },
  ];
}

// crew call-outs and warnings: [id, who, text, condition]
const CALLS = [
  ['thrust', 'FO', 'Thrust set', (s, r) => s.onGround && !s.hasFlown && s.n1 > 0.93 && r.ias > 25],
  ['100', 'FO', 'One hundred knots', (s, r) => s.onGround && !s.hasFlown && r.ias >= 100],
  ['v1', 'FO', 'V one', (s, r, v) => s.onGround && !s.hasFlown && r.ias >= v.v1],
  ['rotate', 'FO', 'Rotate', (s, r, v) => s.onGround && !s.hasFlown && r.ias >= v.vr],
  ['positive', 'FO', 'Positive rate', (s, r) => !s.onGround && r.vs > 300 && r.alt > 25 && s.gearDown],
  ['1000', 'FO', 'One thousand', (s, r, v, ph) => ph === 'final' && r.alt <= 1000],
  ['500', 'FO', 'Five hundred', (s, r, v, ph) => ph === 'final' && r.alt <= 500],
  ['minimums', 'FO', 'Minimums', (s, r, v, ph) => ph === 'final' && r.alt <= 200],
  ['100ft', 'FO', 'One hundred', (s, r, v, ph) => ph === 'final' && r.alt <= 100],
  ['50', 'FO', 'Fifty', (s, r, v, ph) => ph === 'final' && r.alt <= 50],
  ['30', 'FO', 'Thirty', (s, r, v, ph) => ph === 'final' && r.alt <= 30],
  ['20', 'FO', 'Twenty', (s, r, v, ph) => ph === 'final' && r.alt <= 20],
  ['10', 'FO', 'Ten', (s, r, v, ph) => ph === 'final' && r.alt <= 10],
  ['spoilers', 'FO', 'Spoilers', (s) => s.onGround && s.hasFlown && s.spoiler > 0.6],
];
const WARNINGS = [
  ['gear', 'Too low — gear', (s, r) => !s.onGround && s.hasFlown && r.alt < 500 && r.vs < -200 && !s.gearDown],
  ['sink', 'Sink rate', (s, r) => !s.onGround && r.alt < 1500 && r.vs < -1800],
  ['bank', 'Bank angle', (s, r) => !s.onGround && Math.abs(r.bank) > 40],
  ['stall', 'Speed — speed — add thrust', (s) => !s.onGround && (s.alphaProt || s.stall)],
];

export function createAtc({ livery = 'comac', onMessage = () => {} } = {}) {
  const cs = CALLSIGNS[livery] || CALLSIGNS.comac;
  const v = vSpeeds();
  const list = phases(cs, v);
  const st = { index: -1, timeInPhase: 0, called: new Set(), warnAt: {}, remindAt: 0, lowest: Infinity, last: null };

  const emit = (m) => {
    if (m.from === 'TWR') st.last = m;
    onMessage(m);
  };
  const enter = (i) => {
    st.index = i;
    st.timeInPhase = 0;
    st.remindAt = 45;
    st.lowest = Infinity;
    for (const m of list[i].messages) emit(m);
  };
  const phase = () => list[Math.max(0, st.index)];

  function update(s, dt) {
    if (st.index < 0) enter(0);
    const r = readouts(s);
    const ph = phase();
    st.timeInPhase += dt;

    for (const [id, from, text, test] of CALLS) {
      if (!st.called.has(id) && test(s, r, v, ph.id)) {
        st.called.add(id);
        emit({ from, text, speech: text, callout: true });
      }
    }
    for (const [id, text, test] of WARNINGS) {
      if (test(s, r) && s.time > (st.warnAt[id] || 0)) {
        st.warnAt[id] = s.time + 7;
        emit({ from: 'WARN', text, speech: text, callout: true });
      }
    }

    // go-around: thrust up and climbing away from a low approach
    if ((ph.id === 'final' || ph.id === 'intercept') && !s.onGround) {
      st.lowest = Math.min(st.lowest, r.alt);
      if (st.lowest < 1500 && s.throttle > 0.85 && r.vs > 600 && r.alt > st.lowest + 250) {
        for (const id of ['1000', '500', 'minimums', '100ft', '50', '30', '20', '10', 'positive']) st.called.delete(id);
        emit({ from: 'YOU', text: `Going around, ${cs.text}.`, speech: `Going around, ${cs.speech}.` });
        emit({
          from: 'TWR',
          text: `${cs.text}, roger. Fly runway heading, climb to 3,000 feet.`,
          speech: `${cs.speech}, roger. Fly runway heading, climb to three thousand feet.`,
        });
        st.index = 0;
        st.timeInPhase = 0;
        st.goAround = true;
        return;
      }
    }
    // a touch-and-go or bounce back into the air on the landing roll
    if (ph.id === 'rollout' && !s.onGround && r.alt > 60) st.index = 6;

    if (ph.done(s, r)) {
      enter(st.index + 1);
      return;
    }

    // a gentle reminder if the instruction is not being followed
    if (st.timeInPhase > st.remindAt && ph.target.mode === 'fly' && !s.onGround) {
      const err = wrapPi(ph.target.hdg * DEG - s.psi) / DEG;
      const turningTowards = Math.sign(s.phi) === Math.sign(err) && Math.abs(s.phi) > 8 * DEG;
      const h = String(ph.target.hdg).padStart(3, '0');
      if (Math.abs(err) > 30 && !turningTowards) {
        emit({
          from: 'TWR',
          text: `${cs.text}, turn ${err < 0 ? 'left' : 'right'} heading ${h}.`,
          speech: `${cs.speech}, turn ${err < 0 ? 'left' : 'right'} heading ${digits(h)}.`,
        });
      } else if (Math.abs(r.alt - ph.target.alt) > 700 && Math.sign(r.vs) !== Math.sign(ph.target.alt - r.alt)) {
        emit({
          from: 'TWR',
          text: `${cs.text}, check altitude. Maintain ${ph.target.alt.toLocaleString('en-US')} feet.`,
          speech: `${cs.speech}, check altitude. Maintain ${thousands(ph.target.alt)} feet.`,
        });
      }
      st.remindAt = st.timeInPhase + 45;
    }
  }

  // what the autopilot and the HUD bugs should aim for, in SI units
  function target() {
    const t = phase().target;
    return { mode: t.mode, hdg: t.hdg * DEG, alt: t.alt * FT, speed: t.speed * KT, flaps: t.flaps, runway: AIRPORT.runway, display: t };
  }

  function debrief(s) {
    const td = s.touchdown;
    if (!td) return null;
    const fpm = Math.round((td.sink / FT) * 60);
    const along = Math.round(td.x - AIRPORT.runway.x0);
    const off = Math.abs(td.z);
    const notes = [];
    let grade = 'Smooth landing';
    if (fpm > 600) grade = 'Hard landing';
    else if (fpm > 360) grade = 'Firm landing';
    if (fpm <= 200) notes.push('Under 200 ft/min at touchdown is as soft as airline landings get.');
    else if (fpm > 360) notes.push('Aim for under 300 ft/min: start the flare a little earlier, at about 30 ft.');
    if (!td.onRunway) notes.push('You touched down off the runway. Keep the LOC diamond centred all the way down.');
    else if (off > 8) notes.push(`${off.toFixed(0)} m from the centreline — small heading corrections early on final help.`);
    if (td.onRunway && along < 150) notes.push('That was short — close to the threshold. Stay on the glide slope: two red, two white.');
    else if (along > 900) notes.push('Long landing: you floated. Hold the approach speed and do not over-flare.');
    if (td.speed / KT > v.vref + 20) notes.push(`Fast: ${Math.round(td.speed / KT)} kt at touchdown against a reference of ${v.vref} kt.`);
    if (s.tailStrike) notes.push('Tail strike: the pitch went beyond 11.5° on the ground.');
    if (s.bounced) notes.push('The aircraft bounced. If it bounces, hold the attitude — or go around.');
    return {
      grade,
      fpm,
      speed: Math.round(td.speed / KT),
      along,
      centreline: Math.round(off * 10) / 10,
      onRunway: td.onRunway,
      notes,
    };
  }

  return {
    update,
    target,
    debrief,
    phase,
    phases: list,
    speeds: v,
    callsign: cs,
    sayAgain: () => st.last && onMessage({ ...st.last, repeat: true }),
    get index() {
      return Math.max(0, st.index);
    },
  };
}

export const CRASH_TEXT = {
  'gear-up': ['Gear-up landing', 'The wheels were not down and locked. G lowers the gear — do it by 1,500 ft on final.'],
  hard: ['Crashed — far too hard', 'More than 1,000 ft/min at the ground. Follow the glide slope and flare at 30 ft.'],
  wing: ['Wingtip strike', 'The wings must be level at touchdown. Make bank corrections small near the ground.'],
  nose: ['Nose-wheel first', 'The aircraft hit nose-down. Hold a few degrees nose-up through the flare.'],
};

export { ilsDeviation };
