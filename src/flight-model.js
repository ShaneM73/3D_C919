// ---------------------------------------------------------------------------
// Flight model for the simulator. Pure numbers: no rendering, no DOM.
//
// A point-mass model in the aircraft's plane of symmetry with attitude driven
// by a fly-by-wire style control law:
//   · the stick commands pitch rate and roll rate; let go and the attitude holds
//   · bank beyond 33° relaxes back to 33°, pitch stays between −15° and +25°
//   · an angle-of-attack protection lowers the nose before the wing stalls
// Lift, drag and thrust then decide speed, flight path and turn rate, so the
// aircraft still has to be flown: too slow and it sinks, too steep and it
// floats or thumps on.
//
// World axes: +X north (runway 36 points along +X), +Y up, +Z east.
// Heading psi is measured clockwise from north, so a right turn increases it.
//
// The numbers are plausible for a C919-sized twin (66 t, 129 m², 2 × 137.9 kN)
// but they are not COMAC performance data.
// ---------------------------------------------------------------------------

export const KT = 0.514444; // metres per second in one knot
export const FT = 0.3048; // metres in one foot
export const NM = 1852; // metres in one nautical mile
export const G = 9.80665;
const DEG = Math.PI / 180;
const RHO0 = 1.225;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const approach = (cur, target, step) => (cur < target ? Math.min(target, cur + step) : Math.max(target, cur - step));
export const wrapPi = (a) => {
  let r = (a + Math.PI) % (2 * Math.PI);
  if (r < 0) r += 2 * Math.PI;
  return r - Math.PI;
};

export const AIRCRAFT = {
  mass: 66000,
  wingArea: 129,
  thrustMax: 2 * 137900,
  idle: 0.06,
  cl0: 0.25,
  clAlpha: 5.5,
  cd0: 0.022,
  inducedK: 0.04,
  gearCd: 0.02,
  spoilerCd: 0.05,
  spoilerCl: -0.35,
  tailStrike: 11.5 * DEG,
  // per flap-lever detent: angle, extra lift, maximum lift coefficient, extra drag
  flaps: [
    { label: '0', deg: 0, dCl: 0, clMax: 1.45, dCd: 0, vfe: 400 },
    { label: '1', deg: 10, dCl: 0.35, clMax: 1.9, dCd: 0.008, vfe: 230 },
    { label: '2', deg: 15, dCl: 0.55, clMax: 2.15, dCd: 0.015, vfe: 215 },
    { label: '3', deg: 25, dCl: 0.8, clMax: 2.4, dCd: 0.03, vfe: 195 },
    { label: 'FULL', deg: 38, dCl: 1.05, clMax: 2.65, dCd: 0.055, vfe: 180 },
  ],
  vmo: 350, // knots
};

export const airDensity = (altM) => RHO0 * Math.exp(-Math.max(0, altM) / 8500);

// interpolate the flap table by actual flap angle
function flapAero(deg) {
  const t = AIRCRAFT.flaps;
  for (let i = 1; i < t.length; i++) {
    if (deg <= t[i].deg) {
      const k = (deg - t[i - 1].deg) / (t[i].deg - t[i - 1].deg);
      return {
        dCl: lerp(t[i - 1].dCl, t[i].dCl, k),
        clMax: lerp(t[i - 1].clMax, t[i].clMax, k),
        dCd: lerp(t[i - 1].dCd, t[i].dCd, k),
      };
    }
  }
  return t[t.length - 1];
}

export function stallSpeed(flapLever, mass = AIRCRAFT.mass) {
  return Math.sqrt((2 * mass * G) / (RHO0 * AIRCRAFT.wingArea * AIRCRAFT.flaps[flapLever].clMax));
}

// reference speeds in knots for a take-off and a landing flap setting
export function vSpeeds(takeoffFlaps = 2, landingFlaps = 4) {
  const vsTo = stallSpeed(takeoffFlaps) / KT;
  const vsLd = stallSpeed(landingFlaps) / KT;
  const vr = Math.round(vsTo * 1.13);
  return {
    v1: vr - 6,
    vr,
    v2: Math.round(vsTo * 1.2) + 2,
    vref: Math.round(vsLd * 1.23),
    vapp: Math.round(vsLd * 1.23) + 5,
  };
}

export function createFlightState({ x = 0, y = 0, z = 0, psi = 0, v = 0, flapLever = 0, gearDown = true } = {}) {
  return {
    x,
    y, // height of the wheels above the runway, metres
    z,
    v, // true airspeed, m/s
    gamma: 0, // flight-path angle
    psi, // heading
    theta: 0, // pitch
    phi: 0, // bank, positive right wing down
    alpha: 0,
    onGround: y <= 0,
    throttle: 0, // lever, 0 idle … 1 take-off thrust
    n1: AIRCRAFT.idle, // thrust actually delivered, as a fraction of maximum
    flapLever,
    flapDeg: AIRCRAFT.flaps[flapLever].deg,
    gearDown,
    gearPos: gearDown ? 1 : 0, // 1 = down and locked
    speedbrake: 0, // lever
    spoiler: 0, // actual
    brake: 0,
    vs: 0, // vertical speed, m/s
    nz: 1,
    time: 0,
    stall: false,
    alphaProt: false,
    tailStrike: false,
    bounced: 0,
    hasFlown: false,
    touchdown: null, // filled in at the first touchdown after a flight
    crashed: null, // reason, once the flight has ended badly
    stopped: false,
  };
}

/**
 * Advance the state by dt seconds.
 * input: { pitch, roll, yaw } each −1…1 (pitch + = pull, roll/yaw + = right),
 *        { brake } 0…1. Levers (throttle, flapLever, gearDown, speedbrake) are
 *        read from the state so the caller can move them at any time.
 * env:   { runway: { x0, x1, halfWidth } }
 */
export function stepFlight(s, input, dt, env = {}) {
  if (s.crashed) return s;
  const A = AIRCRAFT;
  const pitchIn = clamp(input.pitch || 0, -1, 1);
  const rollIn = clamp(input.roll || 0, -1, 1);
  const yawIn = clamp(input.yaw || 0, -1, 1);
  s.brake = clamp(input.brake || 0, 0, 1);
  s.time += dt;

  // ---- systems: engines spool, flaps and gear travel, spoilers ---------------
  const n1Target = lerp(A.idle, 1, clamp(s.throttle, 0, 1));
  s.n1 += ((n1Target - s.n1) * dt) / (n1Target > s.n1 ? 2.4 : 1.6);
  s.flapDeg = approach(s.flapDeg, A.flaps[s.flapLever].deg, 7.5 * dt);
  s.gearPos = approach(s.gearPos, s.gearDown ? 1 : 0, dt / 7);
  // ground spoilers come up by themselves on a landing roll with the thrust at idle
  const autoSpoiler = s.onGround && s.hasFlown && s.throttle < 0.15 ? 1 : 0;
  s.spoiler = approach(s.spoiler, Math.max(s.speedbrake, autoSpoiler), 1.7 * dt);

  const rho = airDensity(s.y);
  const q = 0.5 * rho * s.v * s.v;
  const eff = clamp(q / 2600, 0, 1.25); // control authority grows with dynamic pressure
  const flap = flapAero(s.flapDeg);
  const alphaStall = (flap.clMax - A.cl0 - flap.dCl) / A.clAlpha;
  const alphaMax = alphaStall - 1.2 * DEG;
  const mach = s.v / 340;
  // thrust falls away with speed and height; the take-off rating sits a little below maximum
  const thrust = A.thrustMax * 0.9 * s.n1 * Math.pow(rho / RHO0, 0.7) * (1 - 0.8 * Math.min(mach, 0.6));
  const weight = A.mass * G;

  const liftCoeff = (alpha, bank) => {
    // a touch of automatic back-pressure in a turn, as the real control law gives
    const comp = Math.abs(bank) < 60 * DEG ? 1 / Math.cos(bank) : 2;
    let cl = (A.cl0 + A.clAlpha * alpha + flap.dCl) * comp + A.spoilerCl * s.spoiler;
    const clMax = flap.clMax;
    let stalled = false;
    if (cl > clMax) {
      // past the stall the wing gives up lift quickly
      cl = Math.max(0.4 * clMax, clMax - 3 * (cl - clMax));
      stalled = true;
    }
    return { cl, stalled };
  };

  if (s.onGround) {
    // ------------------------------------------------------------------ ground
    s.y = 0;
    s.gamma = 0;
    s.phi = approach(s.phi, 0, 20 * DEG * dt);
    // the elevator can lift the nose once there is enough airflow over the tail
    const rotEff = clamp((s.v - 40) / 22, 0, 1);
    let qRate = pitchIn > 0 ? pitchIn * 3.2 * DEG * rotEff : pitchIn * 3 * DEG;
    if (pitchIn <= 0.05 && s.theta > 0) qRate -= (s.v < 62 ? 2.2 : 0.4) * DEG; // the nose settles
    s.theta = clamp(s.theta + qRate * dt, 0, 14 * DEG);
    if (s.theta > A.tailStrike) s.tailStrike = true;
    s.alpha = s.theta;
    const { cl } = liftCoeff(s.alpha, 0);
    const cd = A.cd0 + flap.dCd + A.gearCd * s.gearPos + A.spoilerCd * s.spoiler + A.inducedK * cl * cl * 0.7;
    const lift = q * A.wingArea * cl;
    const drag = q * A.wingArea * cd;
    const normal = Math.max(0, weight - lift - thrust * Math.sin(s.alpha));
    const onRunway = !env.runway || (s.x >= env.runway.x0 - 60 && s.x <= env.runway.x1 + 60 && Math.abs(s.z) <= env.runway.halfWidth);
    s.offRunway = !onRunway;
    const mu = (onRunway ? 0.018 : 0.09) + 0.42 * s.brake * (onRunway ? 1 : 0.6);
    let accel = (thrust * Math.cos(s.alpha) - drag - mu * normal) / A.mass;
    if (s.v <= 0.05 && accel < 0) accel = 0;
    s.v = Math.max(0, s.v + accel * dt);
    // nose-wheel steering at taxi speed, rudder alone when fast
    const steer = s.v < 15 ? (0.32 * s.v) / 15 : lerp(0.32, 0.05, clamp((s.v - 15) / 50, 0, 1));
    s.psi = wrapPi(s.psi + yawIn * steer * dt);
    s.x += s.v * Math.cos(s.psi) * dt;
    s.z += s.v * Math.sin(s.psi) * dt;
    s.vs = 0;
    s.nz = 1;
    s.stall = false;
    s.alphaProt = false;
    s.stopped = s.v < 0.3;
    // lift-off
    if (lift + thrust * Math.sin(s.alpha) > weight * 1.002 && s.theta > 2 * DEG) {
      s.onGround = false;
      s.hasFlown = true;
      s.touchdown = null;
      s.bounced = 0;
    }
    return s;
  }

  // -------------------------------------------------------------------- flight
  // roll: rate command, bank hold, gentle return from steep bank
  let p = rollIn * 15 * DEG * Math.min(1, eff);
  if (Math.abs(rollIn) < 0.05 && Math.abs(s.phi) > 33 * DEG) p = -Math.sign(s.phi) * 4 * DEG;
  if (Math.abs(rollIn) < 0.05 && Math.abs(s.phi) < 1.2 * DEG) p = -s.phi * 2; // wings settle level
  s.phi = clamp(s.phi + p * dt, -55 * DEG, 55 * DEG);

  // pitch: rate command with attitude hold and angle-of-attack protection
  s.alpha = s.theta - s.gamma;
  let qRate = pitchIn * 4 * DEG * Math.min(1, eff);
  s.alphaProt = s.alpha > alphaMax - 1 * DEG;
  if (s.alpha > alphaMax) qRate = Math.min(qRate, -(s.alpha - alphaMax) * 2.5 - 0.6 * DEG);
  s.theta = clamp(s.theta + qRate * dt, -15 * DEG, 25 * DEG);
  s.alpha = s.theta - s.gamma;

  const { cl, stalled } = liftCoeff(s.alpha, s.phi);
  s.stall = stalled;
  const groundEffect = s.y < 12 ? 0.75 : 1; // less induced drag close to the runway
  const cd = A.cd0 + flap.dCd + A.gearCd * s.gearPos + A.spoilerCd * s.spoiler + A.inducedK * cl * cl * groundEffect;
  const lift = q * A.wingArea * cl;
  const drag = q * A.wingArea * cd;
  const v = Math.max(s.v, 20);

  const vDot = (thrust * Math.cos(s.alpha) - drag) / A.mass - G * Math.sin(s.gamma);
  const gammaDot = (lift * Math.cos(s.phi) + thrust * Math.sin(s.alpha) - weight * Math.cos(s.gamma)) / (A.mass * v);
  const psiDot = (lift * Math.sin(s.phi)) / (A.mass * v * Math.cos(s.gamma)) + yawIn * 2 * DEG * Math.min(1, eff);
  s.nz = lift / weight;
  s.v = Math.max(0, s.v + vDot * dt);
  s.gamma = clamp(s.gamma + gammaDot * dt, -60 * DEG, 40 * DEG);
  s.psi = wrapPi(s.psi + psiDot * dt);
  s.vs = s.v * Math.sin(s.gamma);
  s.x += s.v * Math.cos(s.gamma) * Math.cos(s.psi) * dt;
  s.z += s.v * Math.cos(s.gamma) * Math.sin(s.psi) * dt;
  s.y += s.vs * dt;

  // ------------------------------------------------------------- back to earth
  if (s.y <= 0) {
    s.y = 0;
    const sink = -s.vs;
    const onRunway = !env.runway || (s.x >= env.runway.x0 && s.x <= env.runway.x1 && Math.abs(s.z) <= env.runway.halfWidth);
    const td = {
      sink, // m/s
      speed: s.v,
      pitch: s.theta,
      bank: s.phi,
      x: s.x,
      z: s.z,
      onRunway,
      gearDown: s.gearPos > 0.98,
      headingError: env.runway ? wrapPi(s.psi - (env.runway.psi || 0)) : 0,
    };
    if (!s.touchdown) s.touchdown = td;
    if (!td.gearDown) s.crashed = 'gear-up';
    else if (sink > 5.2) s.crashed = 'hard';
    else if (Math.abs(s.phi) > 9 * DEG) s.crashed = 'wing';
    else if (s.theta < -3 * DEG) s.crashed = 'nose';
    else if (sink > 2.6 && s.bounced < 2) {
      // a firm arrival bounces
      s.bounced += 1;
      s.gamma = Math.asin(clamp((0.32 * sink) / Math.max(s.v, 30), 0, 0.2));
      s.vs = s.v * Math.sin(s.gamma);
      s.y = 0.02;
    } else {
      s.onGround = true;
      s.gamma = 0;
      s.vs = 0;
      s.theta = clamp(s.theta, 0, 14 * DEG);
      if (s.theta > A.tailStrike) s.tailStrike = true;
    }
  }
  return s;
}

// ---------------------------------------------------------------------------
// Read-outs in the units a pilot uses
// ---------------------------------------------------------------------------

export function readouts(s) {
  const rho = airDensity(s.y);
  let hdg = Math.round((s.psi / DEG + 360) % 360);
  if (hdg === 0) hdg = 360;
  return {
    ias: (s.v * Math.sqrt(rho / RHO0)) / KT, // indicated airspeed, knots
    alt: s.y / FT, // feet above the runway
    vs: (s.vs / FT) * 60, // feet per minute
    hdg,
    pitch: s.theta / DEG,
    bank: s.phi / DEG,
    n1: Math.round(s.n1 * 100),
    alpha: s.alpha / DEG,
  };
}

// deviation from the instrument landing system of a runway whose threshold is
// at (x0, 0) and which points along +X: metres left/right and above/below a 3°
// glide path that meets the runway 300 m beyond the threshold
export function ilsDeviation(s, runway) {
  const aim = runway.x0 + 300;
  const dist = aim - s.x;
  const gsHeight = Math.tan(3 * DEG) * dist;
  return {
    distance: dist, // metres to the aiming point
    lateral: s.z, // + = right of the centreline
    vertical: s.y - gsHeight, // + = above the glide path
    locDots: clamp(s.z / (Math.max(dist, 300) * Math.tan(1.25 * DEG)), -2.5, 2.5),
    gsDots: clamp((s.y - gsHeight) / (Math.max(dist, 300) * Math.tan(0.36 * DEG)), -2.5, 2.5),
    valid: dist > -200 && dist < 28000 && Math.abs(Math.atan2(s.z, Math.max(dist, 1))) < 35 * DEG,
  };
}

// ---------------------------------------------------------------------------
// A simple autopilot. It flies the same targets the tower gives the pilot —
// heading, altitude, speed — and the landing, so it serves as the demo flight
// and as the test pilot for the model.
// ---------------------------------------------------------------------------

export function createAutopilot() {
  return { throttle: 0, lastV: 0, flare: false };
}

/**
 * target: { mode: 'takeoff' | 'fly' | 'land', hdg (rad), alt (m), speed (m/s), runway }
 * Returns stick input and moves the levers on the state.
 */
export function autopilotStep(ap, s, target, dt) {
  const input = { pitch: 0, roll: 0, yaw: 0, brake: 0 };
  const speeds = vSpeeds();
  const accel = (s.v - ap.lastV) / Math.max(dt, 1e-3);
  ap.lastV = s.v;
  // speeds are flown as indicated airspeed, like the instruction from the tower
  const ias = s.v * Math.sqrt(airDensity(s.y) / RHO0);

  if (s.onGround && !s.hasFlown) {
    // take-off roll: flaps 2, full thrust, hold the centreline, rotate at VR
    s.flapLever = 2;
    s.throttle = 1;
    s.speedbrake = 0;
    input.yaw = clamp(-s.z * 0.02 - wrapPi(s.psi - target.runway.psi) * 3, -1, 1);
    if (s.v > speeds.vr * KT) input.pitch = s.theta < 9 * DEG ? 0.9 : 0;
    return input;
  }

  if (s.onGround) {
    // landing roll: idle, brakes, keep straight
    s.throttle = 0;
    input.yaw = clamp(-s.z * 0.03 - wrapPi(s.psi - target.runway.psi) * 3, -1, 1);
    input.brake = s.v > 3 ? 0.7 : 1;
    input.pitch = -0.3;
    return input;
  }

  let hdgCmd = target.hdg;
  let gammaCmd;
  let speedCmd = target.speed;
  const ils = target.mode === 'land' ? ilsDeviation(s, target.runway) : null;

  let pitchGain = 9;
  if (ils) {
    // localizer: steer to close on the centreline, at most a 30° cut
    hdgCmd = target.runway.psi + clamp(-ils.lateral * 0.0009, -30 * DEG, 30 * DEG);
    // glide slope once the localizer is nearly captured; fly level up to it from below
    const onLoc = Math.abs(ils.lateral) < 400 || target.alt < 30;
    if (onLoc && ils.distance < 24000) {
      gammaCmd = -3 * DEG - clamp(ils.vertical / 150, -1.4, 1) * 2.2 * DEG;
    }
    // configure on the way down: flaps 2, then gear and flaps 3, then flaps FULL
    if (ils.distance < 16000) s.flapLever = Math.max(s.flapLever, 2);
    if (ils.distance < 10500) {
      s.gearDown = true;
      s.flapLever = s.gearPos > 0.6 ? 4 : 3;
    }
    speedCmd = s.flapDeg > 33 ? speeds.vapp * KT : s.flapLever >= 3 ? 152 * KT : Math.min(target.speed, 170 * KT);
    // flare: wash the sink rate out over the last 15 m and close the thrust levers
    if (s.y < 15 && onLoc) {
      gammaCmd = Math.asin(clamp(-(0.45 + 0.21 * s.y) / Math.max(s.v, 50), -0.1, 0));
      pitchGain = 16;
      if (s.y < 9) {
        ap.flare = true;
        speedCmd = 0;
      }
    }
  }

  if (gammaCmd === undefined) {
    // altitude hold: climb or descend at a sensible rate
    const vsCmd = clamp((target.alt - s.y) * 0.12, -9, 12);
    gammaCmd = Math.asin(clamp(vsCmd / Math.max(s.v, 50), -0.2, 0.26));
    if (target.mode === 'takeoff' && s.y < 450) {
      // initial climb: hold about V2 + 15 kt with pitch
      gammaCmd = clamp(0.14 + (s.v - (speeds.v2 + 15) * KT) * 0.012, 0.05, 0.3);
    }
  }

  // lateral: heading error -> bank -> roll stick
  const hdgErr = wrapPi(hdgCmd - s.psi);
  const bankCmd = clamp(hdgErr * 3, -25 * DEG, 25 * DEG) * (s.y < 12 ? 0.5 : 1);
  input.roll = clamp((bankCmd - s.phi) * 3.2, -1, 1);

  // vertical: flight-path error -> pitch stick
  input.pitch = clamp((gammaCmd - s.gamma) * pitchGain, -1, 1);

  // auto-thrust
  if (target.mode === 'takeoff' && s.y < 450) {
    ap.throttle = 1;
  } else if (ap.flare) {
    ap.throttle = 0;
  } else {
    ap.throttle = clamp(ap.throttle + ((speedCmd - ias) * 0.012 - accel * 0.09) * dt * 3, 0, 1);
  }
  s.throttle = ap.throttle;

  // clean up after take-off, speedbrake if far too fast
  if (target.mode !== 'land') {
    ap.flare = false;
    if (s.y > 25 && s.vs > 1) s.gearDown = false;
    const kt = s.v / KT;
    if (s.y > 300) s.flapLever = kt > 195 ? 0 : kt > 170 ? Math.min(s.flapLever, 1) : s.flapLever;
    if (target.flaps !== undefined && kt < AIRCRAFT.flaps[target.flaps].vfe - 5) s.flapLever = Math.max(s.flapLever, target.flaps);
  }
  s.speedbrake = !s.onGround && ias - speedCmd > 12 && !ap.flare && s.y > 300 ? 1 : 0;
  return input;
}
