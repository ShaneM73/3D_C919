import { createFlightState, stepFlight, createAutopilot, autopilotStep, readouts, ilsDeviation, AIRCRAFT, NM } from './flight-model.js';
import { createAtc, AIRPORT, GLOSSARY, CRASH_TEXT } from './atc.js';
import { createSimWorld } from './sim-world.js';

// ---------------------------------------------------------------------------
// Flight simulator: glue between the flight model, the tower script, the
// world and the page. The aircraft stays at the scene origin; the world moves.
// ---------------------------------------------------------------------------

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const CHASE = { pos: [-58, 15.5, -19], target: [5, 5.2, 0] };
const WHO = { TWR: 'TOWER', YOU: 'YOU', FO: 'CO-PILOT', WARN: 'WARNING' };
const fmt = (n) => Math.round(n).toLocaleString('en-US');

export function createSimulator(ctx) {
  const { scene, camera, controls, aircraft, state, heldKeys } = ctx;
  const hud = document.getElementById('simHud');
  const dock = document.getElementById('simDock');
  let world = null;
  let s = null;
  let atc = null;
  let ap = null;
  let hudTimer = 0;
  let lastPhase = '';
  let calloutTimer = 0;
  const keysDown = new Set();
  const sim = {
    active: false,
    paused: false,
    autopilot: false,
    voice: true,
    ended: null,
    airborne: 0,
    thrust: 0,
    brakeHeld: false,
  };

  // ---- page furniture --------------------------------------------------------
  hud.innerHTML = `
    <div class="sim-top glass" role="status" aria-label="Flight instruments">
      <div class="sim-cell" data-k="spd"><small>SPEED · kt</small><b>0</b><i></i></div>
      <div class="sim-cell" data-k="hdg"><small>HEADING · °</small><b>360</b><i></i></div>
      <div class="sim-cell" data-k="alt"><small>ALTITUDE · ft</small><b>0</b><i></i></div>
      <div class="sim-cell" data-k="vs"><small>CLIMB · ft/min</small><b>0</b></div>
      <div class="sim-cell" data-k="thr"><small>THRUST · N1</small><b>6%</b><span class="sim-bar"><em></em></span></div>
      <div class="sim-cell" data-k="cfg"><small>FLAPS · GEAR</small><b>0 · DOWN</b></div>
      <div class="sim-cell" data-k="att"><small>PITCH · BANK</small><b>0° · 0°</b></div>
    </div>
    <div class="sim-ils glass" id="simIls" hidden>
      <div class="sim-loc" title="Localizer: the diamond shows where the runway centreline is"><small>LOC</small><span><em></em></span></div>
      <div class="sim-gs" title="Glide slope: the diamond shows where the 3° path is"><small>G/S</small><span><em></em></span></div>
      <div class="sim-papi" title="PAPI: two red, two white = on the glide path"><small>PAPI</small><span><i></i><i></i><i></i><i></i></span></div>
      <div class="sim-dme"><small>TO RUNWAY</small><b>0.0 NM</b></div>
    </div>
    <div class="sim-callout" id="simCallout" aria-live="assertive"></div>
    <section class="sim-radio glass" aria-label="Radio">
      <header><span class="live-dot"></span><b>RADIO · ${AIRPORT.tower.toUpperCase()}</b>
        <button type="button" data-sim="again" title="Ask the tower to say again  [T]">Say again</button>
        <button type="button" data-sim="voice" aria-pressed="true" title="Voice on / off  [M]">Voice</button></header>
      <ol id="simLog" aria-live="polite"></ol>
    </section>
    <section class="sim-coach glass" aria-label="What to do now">
      <header><small id="simPhaseNo">STEP 1</small><b id="simPhase">Take-off</b><span id="simPhaseZh">起飞</span></header>
      <ul id="simSteps"></ul>
      <details open><summary>What the words mean · 术语</summary><dl id="simTerms"></dl></details>
      <details><summary>Keys · 按键</summary>
        <dl class="sim-keys">
          <dt>S ↓ / W ↑</dt><dd>nose up / nose down</dd>
          <dt>A ← / D →</dt><dd>bank left / right</dd>
          <dt>= / −</dt><dd>more / less thrust (hold)</dd>
          <dt>, . or Q E</dt><dd>rudder, steering on the ground</dd>
          <dt>] / [</dt><dd>flaps out / in one step</dd>
          <dt>G · B</dt><dd>landing gear · speedbrakes</dd>
          <dt>Space</dt><dd>wheel brakes (hold)</dd>
          <dt>V · U</dt><dd>cockpit / outside view · autopilot demo</dd>
          <dt>P · ⌫ · Esc</dt><dd>pause · restart · leave</dd>
        </dl>
      </details>
    </section>
    <div class="sim-result glass" id="simResult" role="dialog" aria-label="Flight result" hidden></div>`;

  dock.innerHTML = `
    <button class="engine-exit" type="button" data-sim="exit" aria-label="Leave the simulator">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14.5 6.5-5.5 5.5 5.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>Exit</span>
    </button>
    <div class="control-group">
      <label class="rudder-wrap" title="Thrust levers — drag, or hold = and −">
        <input id="simThrottle" type="range" min="0" max="100" value="0" step="1" aria-label="Thrust" />
        <span>Thrust · 推力</span>
      </label>
    </div>
    <div class="control-group">
      <span class="interior-group-label">FLAPS<br>襟翼</span>
      <button class="engine-tool" type="button" data-sim="flapIn" title="Flaps in one step  [ [ ]"><b>−</b><span>In</span></button>
      <button class="engine-tool" type="button" data-sim="flapOut" title="Flaps out one step  [ ] ]"><b>+</b><span>Out</span></button>
    </div>
    <div class="control-group">
      <button class="engine-tool" type="button" data-sim="gear" title="Landing gear  [G]"><b>G</b><span>Gear</span></button>
      <button class="engine-tool" type="button" data-sim="speedbrake" title="Speedbrakes  [B]"><b>B</b><span>Spoilers</span></button>
      <button class="engine-tool" type="button" data-sim="brake" title="Wheel brakes — hold  [Space]"><b>␣</b><span>Brakes</span></button>
    </div>
    <div class="control-group">
      <span class="interior-group-label">STICK<br>侧杆</span>
      <div class="stick-pad" id="simStick" role="slider" tabindex="0" aria-label="Side-stick: drag to pitch and roll" aria-valuetext="centred"><i></i></div>
    </div>
    <div class="control-group">
      <button class="engine-tool" type="button" data-sim="view" title="Cockpit / outside view  [V]"><b>V</b><span>View</span></button>
      <button class="engine-tool" type="button" data-sim="auto" aria-pressed="false" title="Let the autopilot fly the circuit  [U]"><b>U</b><span>Autopilot</span></button>
      <button class="engine-tool" type="button" data-sim="pause" aria-pressed="false" title="Pause  [P]"><b>P</b><span>Pause</span></button>
      <button class="engine-tool" type="button" data-sim="restart" title="Back to the runway  [Backspace]"><b>⌫</b><span>Restart</span></button>
    </div>`;

  const $ = (sel) => hud.querySelector(sel);
  const cell = (k) => hud.querySelector(`.sim-cell[data-k="${k}"]`);
  const el = {
    spd: cell('spd'),
    hdg: cell('hdg'),
    alt: cell('alt'),
    vs: cell('vs'),
    thr: cell('thr'),
    cfg: cell('cfg'),
    att: cell('att'),
    ils: $('#simIls'),
    callout: $('#simCallout'),
    log: $('#simLog'),
    result: $('#simResult'),
    throttle: dock.querySelector('#simThrottle'),
    stick: dock.querySelector('#simStick'),
  };

  // ---- radio: captions and voice ------------------------------------------------
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
  let voices = null;
  let audio = null;
  const queue = [];
  let busy = false;
  let busyTimer = 0;

  function pickVoices() {
    if (!synth) return;
    const all = synth.getVoices().filter((v) => /^en[-_]/i.test(v.lang));
    if (!all.length) return;
    const tower = all.find((v) => /en[-_]GB/i.test(v.lang)) || all[0];
    const crew = all.find((v) => v !== tower && /en[-_]US/i.test(v.lang)) || all.find((v) => v !== tower) || tower;
    voices = { TWR: tower, YOU: crew, FO: crew, WARN: crew };
  }

  // the click of a transmitter keying up
  function squelch() {
    if (!sim.voice) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const len = Math.floor(audio.sampleRate * 0.07);
      const buf = audio.createBuffer(1, len, audio.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) * 0.5;
      const src = audio.createBufferSource();
      src.buffer = buf;
      const gain = audio.createGain();
      gain.gain.value = 0.12;
      src.connect(gain).connect(audio.destination);
      src.start();
    } catch {
      /* no audio available: captions only */
    }
  }

  function speak(m, onEnd) {
    if (!sim.voice || !synth) return false;
    if (!voices) pickVoices();
    // no English voice installed (or not loaded yet): captions carry the message alone
    if (!voices) return false;
    try {
      const u = new SpeechSynthesisUtterance(m.speech || m.text);
      u.lang = 'en-US';
      if (voices?.[m.from]) u.voice = voices[m.from];
      u.rate = m.from === 'TWR' ? 1.06 : 1.14;
      u.pitch = m.from === 'TWR' ? 0.82 : m.from === 'YOU' ? 1.18 : 1.0;
      u.volume = m.from === 'WARN' ? 1 : 0.9;
      if (onEnd) u.onend = u.onerror = onEnd;
      synth.speak(u);
      return true;
    } catch {
      return false;
    }
  }

  function caption(m) {
    const li = document.createElement('li');
    li.className = `sim-msg sim-${m.from.toLowerCase()}`;
    li.innerHTML = `<small>${WHO[m.from]}${m.repeat ? ' · again' : ''}</small><span></span>`;
    li.lastElementChild.textContent = m.text;
    el.log.append(li);
    while (el.log.children.length > 5) el.log.firstElementChild.remove();
  }

  function pump() {
    if (busy || !queue.length || !sim.active) return;
    const m = queue.shift();
    busy = true;
    caption(m);
    const words = m.text.split(/\s+/).length;
    const est = 900 + words * 330;
    const done = () => {
      if (!busy) return;
      busy = false;
      clearTimeout(busyTimer);
      setTimeout(pump, 350);
    };
    squelch();
    const spoken = speak(m, done);
    busyTimer = setTimeout(done, spoken ? est * 1.7 + 2500 : est);
  }

  function onMessage(m) {
    if (m.callout) {
      // crew calls and warnings are time-critical: show at once, say if the radio is quiet
      caption(m);
      el.callout.textContent = m.text;
      el.callout.className = `sim-callout is-on${m.from === 'WARN' ? ' is-warn' : ''}`;
      calloutTimer = 2.4;
      if (!busy && !(synth && synth.speaking)) speak(m);
      return;
    }
    queue.push(m);
    pump();
  }

  // ---- coach ----------------------------------------------------------------------
  function renderCoach() {
    const ph = atc.phase();
    $('#simPhaseNo').textContent = `STEP ${atc.index + 1} / ${atc.phases.length}`;
    $('#simPhase').textContent = ph.title;
    $('#simPhaseZh').textContent = ph.zh;
    // show the keys named in each step as key caps
    const keycaps = (t) => t.replace(/(^| )([\[\]=−,.]|[A-Z]|Space|Backspace|Esc)(?= |$|[,;:)])/g, '$1<kbd>$2</kbd>');
    $('#simSteps').innerHTML = ph.steps.map((t) => `<li>${keycaps(t)}</li>`).join('');
    $('#simTerms').innerHTML = ph.terms
      .map((k) => GLOSSARY[k])
      .map((g) => `<dt>${g.term}<span lang="zh">${g.zh}</span></dt><dd>${g.text}</dd>`)
      .join('');
  }

  // ---- flight -----------------------------------------------------------------------
  function resetFlight() {
    s = createFlightState({ x: AIRPORT.runway.x0 + 60, psi: AIRPORT.runway.psi });
    ap = createAutopilot();
    queue.length = 0;
    busy = false;
    clearTimeout(busyTimer);
    if (synth) synth.cancel();
    el.log.innerHTML = '';
    el.result.hidden = true;
    sim.ended = null;
    sim.paused = false;
    sim.thrust = 0;
    lastPhase = '';
    atc = createAtc({ livery: state.livery, onMessage });
    state.flaps = 0;
    state.speedbrake = false;
    state.gearDown = true;
    ctx.setStick(0, 0);
    ctx.setRudder(0);
    heldKeys.clear();
    keysDown.clear();
    ctx.applyTargets();
    syncDock();
  }

  function syncDock() {
    const set = (name, on) => {
      const b = dock.querySelector(`[data-sim="${name}"]`);
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    };
    set('gear', state.gearDown);
    set('speedbrake', state.speedbrake);
    set('auto', sim.autopilot);
    set('pause', sim.paused);
    set('brake', sim.brakeHeld);
    const v = hud.querySelector('[data-sim="voice"]');
    v.classList.toggle('is-on', sim.voice);
    v.setAttribute('aria-pressed', String(sim.voice));
  }

  const cockpit = () => state.inspect === 'interior';

  function setView(inside) {
    if (inside) ctx.setInteriorZone('pilot');
    else {
      if (cockpit()) ctx.setInspectMode('exterior');
      ctx.flyCamera(CHASE.pos, CHASE.target, 1.1, 1);
    }
  }

  function start() {
    if (sim.active) return;
    if (!world) {
      world = createSimWorld({ anisotropy: ctx.anisotropy });
      scene.add(world.group, world.shadow);
    }
    ctx.prepare();
    sim.active = true;
    document.body.classList.add('is-sim');
    hud.hidden = false;
    dock.hidden = false;
    world.group.visible = true;
    camera.far = 110000;
    aircraft.root.rotation.order = 'ZXY';
    aircraft.root.position.set(0, 0, 0);
    controls.minDistance = 12;
    controls.maxDistance = 260;
    sim.autopilot = false;
    resetFlight();
    renderCoach();
    ctx.applyViewOffset();
    ctx.flyCamera(CHASE.pos, CHASE.target, 1.2, 1);
    ctx.syncUI();
  }

  function stop() {
    if (!sim.active) return;
    sim.active = false;
    if (synth) synth.cancel();
    queue.length = 0;
    busy = false;
    clearTimeout(busyTimer);
    document.body.classList.remove('is-sim');
    hud.hidden = true;
    dock.hidden = true;
    world.group.visible = false;
    world.shadow.visible = false;
    camera.far = 900;
    camera.near = 0.1;
    camera.updateProjectionMatrix();
    aircraft.root.rotation.set(0, 0, 0, 'XYZ');
    state.flaps = 0;
    state.speedbrake = false;
    state.gearDown = true;
    ctx.setStick(0, 0);
    ctx.setRudder(0);
    heldKeys.clear();
    keysDown.clear();
    ctx.restore();
  }

  function finish(kind) {
    sim.ended = kind;
    const d = atc.debrief(s);
    let html = '';
    if (kind === 'crash') {
      const [title, why] = CRASH_TEXT[s.crashed] || ['Crashed', ''];
      html = `<small>FLIGHT ENDED · 飞行结束</small><h3>${title}</h3><p>${why}</p>`;
    } else {
      html = `<small>FLIGHT COMPLETE · 飞行完成</small><h3>${d.grade}</h3>`;
    }
    if (d) {
      html += `<dl>
        <div><dt>Touchdown rate</dt><dd>${d.fpm} <span>ft/min</span></dd></div>
        <div><dt>Speed</dt><dd>${d.speed} <span>kt</span></dd></div>
        <div><dt>From the threshold</dt><dd>${fmt(d.along)} <span>m</span></dd></div>
        <div><dt>Off the centreline</dt><dd>${d.centreline} <span>m</span></dd></div>
      </dl>`;
      if (kind !== 'crash') html += `<ul>${d.notes.map((n) => `<li>${n}</li>`).join('')}</ul>`;
    }
    html += `<p class="sim-result-actions"><button type="button" data-sim="restart">Fly again</button><button type="button" data-sim="exit">Leave the simulator</button></p>`;
    el.result.innerHTML = html;
    el.result.hidden = false;
  }

  // one physics step of h seconds
  function tick(h) {
    s.flapLever = state.flaps;
    s.gearDown = state.gearDown;
    s.speedbrake = state.speedbrake ? 1 : 0;
    atc.update(s, h);
    let input;
    if (sim.autopilot) {
      input = autopilotStep(ap, s, atc.target(), h);
      // the autopilot moves the real levers so the cockpit and the wing follow
      if (s.flapLever !== state.flaps) state.flaps = s.flapLever;
      if (s.gearDown !== state.gearDown) {
        state.gearDown = s.gearDown;
        ctx.applyTargets();
      }
      state.speedbrake = s.speedbrake > 0.5;
      ctx.setStick(input.roll, input.pitch);
      ctx.setRudder(input.yaw);
    } else {
      // the surfaces fly the aircraft: read back where the actuators are
      const act = aircraft.getControls().actual;
      input = { pitch: act.pitch, roll: act.roll, yaw: act.yaw, brake: sim.brakeHeld || keysDown.has(' ') ? 1 : 0 };
    }
    stepFlight(s, input, h, { runway: AIRPORT.runway });
    if (s.crashed) finish('crash');
    else if (atc.phase().id === 'done' && s.stopped) finish('done');
  }

  // run the flight ahead without drawing it (used by the automated checks)
  function advance(seconds) {
    const n = Math.round(seconds * 60);
    for (let i = 0; i < n && sim.active && !sim.ended; i++) tick(1 / 60);
  }

  // ---- per-frame --------------------------------------------------------------------
  function update(rawDt) {
    if (!sim.active) return;
    const dt = clamp(Number.isFinite(rawDt) ? rawDt : 0.016, 0, 0.1);

    if (!sim.paused && !sim.ended) {
      // thrust lever from the keyboard
      const up = keysDown.has('=') || keysDown.has('+') || keysDown.has('pageup');
      const down = keysDown.has('-') || keysDown.has('_') || keysDown.has('pagedown');
      if (!sim.autopilot && (up || down)) s.throttle = clamp(s.throttle + (up ? 0.5 : -0.5) * dt, 0, 1);

      const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
      for (let i = 0; i < steps && !sim.ended; i++) tick(dt / steps);
    }

    // engines, wheels and attitude of the model
    sim.airborne = s.onGround ? 0 : 1;
    sim.thrust = s.n1;
    state.fanTarget = 2.2 + s.n1 * 10.5;
    state.powerTarget = 0.38 + 0.62 * s.n1;
    const inside = cockpit();
    if (inside) aircraft.root.rotation.set(0, 0, 0);
    else aircraft.root.rotation.set(s.phi, 0, s.theta);
    aircraft.root.position.set(0, 0, 0);
    const near = inside ? 0.1 : 1;
    if (camera.near !== near || camera.far !== 110000) {
      camera.near = near;
      camera.far = 110000;
      camera.updateProjectionMatrix();
    }
    const papi = world.update(s, inside);

    // instruments, ten times a second
    if (sim.paused) {
      el.callout.textContent = 'Paused — press P';
      el.callout.className = 'sim-callout is-on';
      calloutTimer = 0.01;
    } else if (calloutTimer > 0) {
      calloutTimer -= dt;
      if (calloutTimer <= 0) el.callout.className = 'sim-callout';
    }
    hudTimer -= dt;
    if (hudTimer > 0) return;
    hudTimer = 0.1;
    const r = readouts(s);
    const t = atc.target().display;
    const ph = atc.phase();
    if (ph.id !== lastPhase) {
      lastPhase = ph.id;
      renderCoach();
    }
    const put = (c, text, bug = '') => {
      c.children[1].textContent = text;
      if (c.children[2] && c.children[2].tagName === 'I') c.children[2].textContent = bug;
    };
    const flying = !s.onGround;
    put(el.spd, fmt(r.ias), ph.id === 'takeoff' ? `VR ${atc.speeds.vr}` : t.speed ? `→ ${t.speed}` : '');
    put(el.hdg, String(r.hdg).padStart(3, '0'), `→ ${String(t.hdg).padStart(3, '0')}`);
    put(el.alt, fmt(r.alt), t.alt ? `→ ${fmt(t.alt)}` : '');
    put(el.vs, `${r.vs > 30 ? '+' : ''}${fmt(Math.round(r.vs / 10) * 10)}`);
    put(el.thr, `${r.n1}%`);
    el.thr.querySelector('em').style.width = `${r.n1}%`;
    put(el.cfg, `${AIRCRAFT.flaps[s.flapLever].label} · ${s.gearPos > 0.98 ? 'DOWN' : s.gearPos < 0.02 ? 'UP' : '···'}`);
    put(el.att, `${r.pitch.toFixed(0)}° · ${Math.abs(r.bank) < 0.5 ? '0°' : `${Math.abs(r.bank).toFixed(0)}° ${r.bank < 0 ? 'L' : 'R'}`}`);
    el.spd.classList.toggle('is-warn', flying && (s.alphaProt || s.stall || r.ias > AIRCRAFT.flaps[s.flapLever].vfe));
    el.vs.classList.toggle('is-warn', flying && r.alt < 1500 && r.vs < -1500);
    el.cfg.classList.toggle('is-warn', flying && r.alt < 800 && r.vs < -100 && !s.gearDown && s.hasFlown && ph.target.mode === 'land');
    el.hdg.classList.toggle('is-ok', Math.abs(((r.hdg - t.hdg + 540) % 360) - 180) < 6);
    el.alt.classList.toggle('is-ok', t.alt > 0 && Math.abs(r.alt - t.alt) < 150);

    const ils = ilsDeviation(s, AIRPORT.runway);
    const showIls = ph.target.mode === 'land' && ils.valid && !s.onGround;
    el.ils.hidden = !showIls;
    if (showIls) {
      el.ils.querySelector('.sim-loc em').style.left = `${50 - (ils.locDots / 2.5) * 46}%`;
      el.ils.querySelector('.sim-gs em').style.top = `${50 + (ils.gsDots / 2.5) * 46}%`;
      el.ils.querySelector('.sim-dme b').textContent = `${(Math.max(0, AIRPORT.runway.x0 - s.x) / NM).toFixed(1)} NM`;
      const dots = el.ils.querySelectorAll('.sim-papi i');
      for (let i = 0; i < 4; i++) dots[i].className = papi[i] === 'w' ? 'w' : 'r';
    }
    if (document.activeElement !== el.throttle) el.throttle.value = String(Math.round(s.throttle * 100));
    const cmd = aircraft.getControls().command;
    el.stick.firstElementChild.style.transform = `translate(${(cmd.roll * 16).toFixed(1)}px, ${(cmd.pitch * 16).toFixed(1)}px)`;
    syncDock();
  }

  // ---- input ------------------------------------------------------------------------
  const HOLD = { a: 'a', d: 'd', w: 'w', s: 's', arrowleft: 'a', arrowright: 'd', arrowup: 'w', arrowdown: 's', ',': ',', '.': '.', q: ',', e: '.' };

  function action(name) {
    if (name === 'exit') return stop();
    if (name === 'restart') {
      sim.autopilot = false;
      resetFlight();
      renderCoach();
      if (!cockpit()) ctx.flyCamera(CHASE.pos, CHASE.target, 0.8, 1);
      return undefined;
    }
    if (name === 'pause') sim.paused = !sim.paused;
    else if (name === 'voice') {
      sim.voice = !sim.voice;
      if (!sim.voice && synth) synth.cancel();
    } else if (name === 'again') atc.sayAgain();
    else if (name === 'view') setView(!cockpit());
    else if (name === 'auto') {
      sim.autopilot = !sim.autopilot;
      ap = createAutopilot();
      ap.throttle = s.throttle;
      if (!sim.autopilot) {
        ctx.setStick(0, 0);
        ctx.setRudder(0);
      }
    } else if (sim.ended || sim.autopilot) return undefined;
    else if (name === 'gear') {
      if (!s.onGround || state.gearDown === false) {
        state.gearDown = !state.gearDown;
        ctx.applyTargets();
      }
    } else if (name === 'speedbrake') state.speedbrake = !state.speedbrake;
    else if (name === 'flapOut') state.flaps = Math.min(4, state.flaps + 1);
    else if (name === 'flapIn') state.flaps = Math.max(0, state.flaps - 1);
    syncDock();
    return undefined;
  }

  const KEYS = { escape: 'exit', backspace: 'restart', p: 'pause', m: 'voice', t: 'again', v: 'view', u: 'auto', g: 'gear', b: 'speedbrake', ']': 'flapOut', '[': 'flapIn' };

  // returns true when the key belongs to the simulator
  function onKey(e, isDown) {
    if (!sim.active) return false;
    const k = e.key.toLowerCase();
    if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', ' ', 'pageup', 'pagedown', 'backspace'].includes(k)) e.preventDefault();
    if (!isDown) {
      keysDown.delete(k);
      if (HOLD[k]) heldKeys.delete(HOLD[k]);
      return true;
    }
    if (HOLD[k]) {
      if (!sim.autopilot && !sim.ended) heldKeys.add(HOLD[k]);
      return true;
    }
    if (['=', '+', '-', '_', 'pageup', 'pagedown', ' '].includes(k)) {
      keysDown.add(k);
      return true;
    }
    if (e.repeat) return true;
    if (k === '1') action(cockpit() ? 'view' : 'noop');
    else if (k === '7') action(cockpit() ? 'noop' : 'view');
    else if (KEYS[k]) action(KEYS[k]);
    return true;
  }

  const click = (e) => {
    const b = e.target.closest('[data-sim]');
    if (b && b.dataset.sim !== 'brake') action(b.dataset.sim);
  };
  hud.addEventListener('click', click);
  dock.addEventListener('click', click);
  const brakeBtn = dock.querySelector('[data-sim="brake"]');
  const brake = (on) => () => {
    sim.brakeHeld = on;
  };
  brakeBtn.addEventListener('pointerdown', brake(true));
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) brakeBtn.addEventListener(ev, brake(false));
  el.throttle.addEventListener('input', () => {
    if (s && !sim.autopilot) s.throttle = Number(el.throttle.value) / 100;
  });
  // hand the keyboard back to the aircraft as soon as the lever is let go
  for (const ev of ['pointerup', 'change']) el.throttle.addEventListener(ev, () => el.throttle.blur());
  const padMove = (e) => {
    const r = el.stick.getBoundingClientRect();
    if (!sim.autopilot) ctx.setStick(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
  };
  el.stick.addEventListener('pointerdown', (e) => {
    el.stick.setPointerCapture(e.pointerId);
    el.stick.classList.add('is-held');
    padMove(e);
  });
  el.stick.addEventListener('pointermove', (e) => el.stick.classList.contains('is-held') && padMove(e));
  const padUp = () => {
    el.stick.classList.remove('is-held');
    if (!sim.autopilot) ctx.setStick(0, 0);
  };
  el.stick.addEventListener('pointerup', padUp);
  el.stick.addEventListener('pointercancel', padUp);
  if (synth) {
    synth.addEventListener?.('voiceschanged', pickVoices);
    pickVoices();
  }

  Object.assign(sim, { start, stop, update, onKey, action, advance });
  Object.defineProperties(sim, {
    flight: { get: () => s },
    atc: { get: () => atc },
    world: { get: () => world },
  });
  return sim;
}
