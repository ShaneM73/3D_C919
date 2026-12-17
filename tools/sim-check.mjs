// Flies the simulator's whole exercise in Node, with the autopilot as test
// pilot, and checks that the numbers stay believable. No browser needed:
//   node tools/sim-check.mjs
import { createFlightState, stepFlight, createAutopilot, autopilotStep, readouts, vSpeeds, stallSpeed, KT } from '../src/flight-model.js';
import { createAtc, AIRPORT } from '../src/atc.js';

let passed = 0;
function check(ok, label, detail = '') {
  if (!ok) throw new Error(`FAIL: ${label} ${detail}`);
  passed += 1;
  console.log(`  ok  ${label}${detail ? `  (${detail})` : ''}`);
}

const env = { runway: AIRPORT.runway };
const dt = 1 / 60;

// ---- reference speeds ---------------------------------------------------------
const v = vSpeeds();
console.log('\nReference speeds', v);
check(v.vr > 125 && v.vr < 150 && v.v1 < v.vr && v.v2 > v.vr, 'take-off speeds are ordered V1 < VR < V2 and near 135–145 kt');
check(v.vref > 125 && v.vref < 140, 'landing reference speed is about 130 kt');
check(stallSpeed(0) / KT > 140 && stallSpeed(4) / KT < 115, 'flaps lower the stall speed from ~148 kt clean to ~108 kt');

// ---- one full circuit -----------------------------------------------------------
console.log('\nCircuit flown by the autopilot');
const s = createFlightState({ x: 60 });
const ap = createAutopilot();
const radio = [];
const order = [];
const atc = createAtc({ onMessage: (m) => radio.push(m) });
let liftoff = null;
let maxBank = 0;
let maxAlt = 0;
let minIasAirborne = Infinity;
for (let i = 0; i < 60 * 60 * 20; i++) {
  atc.update(s, dt);
  stepFlight(s, autopilotStep(ap, s, atc.target(), dt), dt, env);
  const r = readouts(s);
  if (!liftoff && !s.onGround) liftoff = { t: s.time, ias: r.ias, x: s.x, pitch: r.pitch };
  if (!s.onGround) {
    maxBank = Math.max(maxBank, Math.abs(r.bank));
    maxAlt = Math.max(maxAlt, r.alt);
    minIasAirborne = Math.min(minIasAirborne, r.ias);
  }
  const id = atc.phase().id;
  if (order[order.length - 1] !== id) order.push(id);
  if (s.crashed || (id === 'done' && s.stopped)) break;
}
const d = atc.debrief(s);
check(!s.crashed, 'the flight ends without a crash');
check(liftoff.t > 20 && liftoff.t < 40, 'lift-off after a 20–40 s roll', `${liftoff.t.toFixed(0)} s`);
check(liftoff.ias > v.vr && liftoff.ias < v.vr + 25, 'lift-off just above VR', `${liftoff.ias.toFixed(0)} kt`);
check(liftoff.x < 1800 && liftoff.pitch < 11.5, 'airborne in the first half of the runway without a tail strike');
check(order.join(' ') === 'takeoff crosswind downwind descend base intercept final rollout done', 'tower phases come in circuit order');
check(maxAlt > 2900 && maxAlt < 3150, 'levels off at 3,000 ft', `${maxAlt.toFixed(0)} ft`);
check(maxBank <= 26, 'bank stays within 25°', `${maxBank.toFixed(0)}°`);
check(minIasAirborne > v.vref - 8, 'never slower than the approach reference', `${minIasAirborne.toFixed(0)} kt`);
check(d.onRunway && d.along > 150 && d.along < 900, 'touches down in the touchdown zone', `${d.along} m from the threshold`);
check(d.fpm < 360 && d.centreline < 15, 'smooth and near the centreline', `${d.fpm} ft/min, ${d.centreline} m off`);
check(s.x < AIRPORT.runway.x1 - 500, 'stops with runway to spare', `at ${s.x.toFixed(0)} m`);
check(s.time > 420 && s.time < 800, 'the circuit takes about ten minutes', `${(s.time / 60).toFixed(1)} min`);
const said = radio.filter((m) => m.from === 'TWR').map((m) => m.text).join(' | ');
check(/cleared for take-off/.test(said) && /heading 270/.test(said) && /heading 180/.test(said) && /cleared ILS/.test(said) && /cleared to land/.test(said), 'the tower issues every clearance');
check(radio.filter((m) => m.from === 'YOU').length >= 7, 'each instruction is read back');
const calls = radio.filter((m) => m.callout).map((m) => m.text);
check(['V one', 'Rotate', 'Positive rate', 'One thousand', 'Fifty', 'Ten', 'Spoilers'].every((c) => calls.includes(c)), 'crew call-outs are made');

// ---- things that should end badly ---------------------------------------------------
console.log('\nBad arrivals');
const arrive = (opts, gamma, pitch = 2, throttle = 0) => {
  const f = createFlightState({ x: 500, y: 25, v: 72, flapLever: 4, ...opts });
  f.throttle = throttle;
  f.n1 = 0.06 + 0.94 * throttle;
  f.gamma = (gamma * Math.PI) / 180;
  f.theta = (pitch * Math.PI) / 180;
  f.hasFlown = true;
  for (let i = 0; i < 60 * 20 && !f.crashed && !f.onGround; i++) stepFlight(f, { pitch: 0, roll: 0, yaw: 0 }, dt, env);
  return f;
};
check(arrive({}, -9, -6).crashed === 'hard', 'diving into the runway at 9° is a crash');
check(arrive({ gearDown: false }, -1.2).crashed === 'gear-up', 'landing with the wheels up is caught');
const gentle = arrive({ y: 4 }, -1, 2);
check(!gentle.crashed && gentle.onGround && gentle.touchdown.sink < 2.6, 'a shallow 1° arrival is a normal landing', `${gentle.touchdown.sink.toFixed(1)} m/s`);

console.log(`\nAll ${passed} flight-model checks passed.`);
