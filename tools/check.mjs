/**
 * End-to-end browser check for the C919 Interactive Airframe Study.
 *
 * Normal use:
 *   pnpm build && pnpm serve   (in another terminal)
 *   CHROME_PATH="/path/to/chrome" node tools/check.mjs
 *
 * In a sandboxed environment where Node cannot spawn a browser:
 *   start Chrome with --remote-debugging-port=9333 and the viewer URL,
 *   then run: CDP_URL=http://127.0.0.1:9333 CDP_REUSE=1 node tools/check.mjs
 */
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const cdpUrl = process.env.CDP_URL || '';
const shotsDir = process.env.CHECK_SHOTS ? resolve(root, process.env.CHECK_SHOTS) : '';
const standalonePath = process.env.STANDALONE_PATH ? resolve(root, process.env.STANDALONE_PATH) : '';

let passed = 0;
function check(condition, label) {
  if (!condition) throw new Error(`FAIL: ${label}`);
  passed += 1;
  console.log(`  ok  ${label}`);
}
function section(label) {
  console.log(`\n${label}`);
}

function chromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  return candidates.find((p) => existsSync(p));
}

const browser = cdpUrl
  ? await chromium.connectOverCDP(cdpUrl)
  : await chromium.launch({
      executablePath: chromePath(),
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-crash-reporter',
        '--enable-unsafe-swiftshader',
        '--use-angle=swiftshader',
      ],
    });
// A freshly launched browser has no default context; a CDP browser does.
const context = browser.contexts()[0] ?? (await browser.newContext({ viewport: { width: 1440, height: 900 } }));
let page;
if (cdpUrl && process.env.CDP_REUSE === '1') {
  page = context.pages().find((p) => p.url().includes('4173')) || context.pages()[0];
  await page.bringToFront();
} else {
  page = await context.newPage();
}
await page.bringToFront();

const errors = [];
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(`console: ${m.text()}`);
});

const getState = () => page.evaluate(() => window.__C919__.getState());
const snapshot = () => page.evaluate(() => window.__C919__.snapshot());
const wait = (ms) => page.waitForTimeout(ms);
async function waitTween(timeout = 30000) {
  try {
    await page.waitForFunction('!window.__C919__.getState().cameraTween', null, {
      timeout,
      polling: 150,
    });
  } catch {
    console.log('  ! camera tween did not finish in time');
  }
  await wait(300);
}
async function waitFor(expression, timeout = 30000) {
  await page.waitForFunction(expression, null, { timeout, polling: 150 });
}
async function blur() {
  await page.evaluate(() => document.activeElement?.blur?.());
}
async function screenshotIfWanted(name) {
  if (!shotsDir) return;
  mkdirSync(shotsDir, { recursive: true });
  await page.screenshot({ path: join(shotsDir, name), timeout: 30000 });
}

try {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${base}?check=${Date.now()}`, { waitUntil: 'load', timeout: 30000 });
  await page.waitForFunction('window.__C919_READY__ === true', null, { timeout: 90000 });
  await wait(900);

  section('Initial render');
  check((await page.title()).includes('C919'), 'page title identifies the C919 study');
  check((await page.locator('.hotspot').count()) === 6, 'six aircraft hotspots exist');
  check((await page.locator('.view-btn').count()) === 7, 'seven camera presets exist (six outside views + Pilot view)');
  check((await page.locator('.livery-btn').count()) === 3, 'three liveries exist');
  check((await page.locator('.inspect-btn').count()) === 6, 'six inspection modes exist (incl. Engine Lab and Interior)');
  check((await page.locator('#engineDock .engine-module').count()) === 7, 'seven Engine Lab modules exist');
  check((await page.locator('#loader').isHidden()) || (await page.evaluate(() => getComputedStyle(document.getElementById('loader')).visibility === 'hidden')), 'loader has cleared');
  let s = await getState();
  check(s.ready && s.livery === 'comac' && s.mode === 'hangar' && s.preset === 'overview', 'initial state is COMAC / hangar / overview');
  check(s.featureId === 'leap' && s.selectedPin === 'leap', 'initial feature is LEAP-1C');
  check((await page.locator('#featureTitle').textContent()) === 'LEAP-1C turbofan', 'feature card shows LEAP-1C');
  check((await snapshot()).hotspotVisibility.leap === true, 'LEAP-1C hotspot is visible and clickable from overview');
  await screenshotIfWanted('desktop-hero.png');

  section('Livery studio');
  await page.locator('[data-livery="chinaEastern"]').click();
  await wait(250);
  check((await getState()).livery === 'chinaEastern', 'China Eastern livery activates');
  check((await page.locator('[data-livery="chinaEastern"]').getAttribute('aria-checked')) === 'true', 'livery radio reflects selection');
  await page.locator('[data-livery="brocade"]').click();
  await wait(250);
  check((await getState()).livery === 'brocade', 'Cloud Brocade concept livery activates');
  await screenshotIfWanted('desktop-brocade.png');
  await page.locator('[data-livery="comac"]').click();
  await wait(250);
  check((await getState()).livery === 'comac', 'COMAC prototype livery restores');

  section('Technical inspection');
  await page.locator('.inspect-btn[data-inspect="xray"]').click();
  await wait(500);
  s = await getState();
  check(s.inspect === 'xray' && s.mode === 'hangar', 'X-ray activates in hangar mode');
  check((await page.locator('body').getAttribute('class') || '').includes('inspect-xray'), 'body receives the X-ray mode class');
  check((await page.locator('#inspectBadge').isVisible()) && (await page.locator('#inspectBadgeText').textContent()).includes('X-RAY'), 'X-ray badge names the active mode');
  check(await page.evaluate(() => { const d = window.__C919__.debug(); return d.aircraft.parts.interior.visible === true && d.aircraft.parts.nosePart.children[0].material === d.aircraft.materials.xray; }), 'X-ray reveals the interior and swaps shells to the Fresnel material');
  await screenshotIfWanted('inspection-xray.png');

  await page.locator('.inspect-btn[data-inspect="exploded"]').click();
  await waitFor('window.__C919__.getState().inspect === "exploded"');
  try {
    await page.waitForFunction('window.__C919__.getState().explodeAmount > 0.9', null, { timeout: 50000, polling: 200 });
  } catch {
    console.log('  ! exploded animation did not reach 0.9 in this slow headless run');
  }
  await wait(500);
  check((await getState()).exploded === true, 'Exploded mode engages');
  check((await page.locator('.explode-label.is-visible').count()) >= 5, 'exploded callout labels track their components');
  check(await page.evaluate(() => window.__C919__.debug().aircraft.parts.mainBody.visible === false), 'centre shell yields to the exposed cabin');
  await screenshotIfWanted('inspection-exploded.png');

  await page.locator('.inspect-btn[data-inspect="cutaway"]').click();
  await waitFor('window.__C919__.getState().inspect === "cutaway"');
  await wait(500);
  check((await getState()).inspect === 'cutaway', 'Cutaway mode engages');
  check(await page.evaluate(() => { const d = window.__C919__.debug(); const m = d.aircraft.materials; return d.aircraft.parts.interior.visible === true && Array.isArray(m.body.clippingPlanes) && m.body.clippingPlanes.length === 1 && m.body.side === 2; }), 'cutaway clips the near shell and opens the interior');
  check((await page.locator('.inspect-btn[data-inspect="cutaway"]').getAttribute('aria-pressed')) === 'true', 'cutaway button reflects its active state');
  await screenshotIfWanted('inspection-cutaway.png');

  await page.locator('.inspect-btn[data-inspect="exterior"]').click();
  await waitFor('window.__C919__.getState().inspect === "exterior"');
  try {
    await page.waitForFunction('window.__C919__.getState().explodeAmount < 0.05', null, { timeout: 50000, polling: 200 });
  } catch {
    console.log('  ! exploded parts were still easing back in this slow headless run');
  }
  await waitTween();
  check(await page.evaluate(() => { const d = window.__C919__.debug(); const m = d.aircraft.materials; return d.aircraft.parts.interior.visible === false && m.body.clippingPlanes.length === 0 && m.body.side === 0 && d.aircraft.parts.nosePart.children[0].material !== m.xray; }), 'Exterior mode restores materials, clipping and interior visibility');
  check((await page.locator('#inspectBadge').isHidden()) === true, 'inspection badge clears on exterior');

  section('Feature hotspots');
  const wingletPin = page.locator('.hotspot[data-hotspot="winglet"]');
  check(await wingletPin.evaluate((el) => el.classList.contains('is-visible')), 'winglet hotspot is visible');
  await wingletPin.click({ timeout: 15000 });
  await waitTween();
  s = await getState();
  check(s.featureId === 'winglet' && s.selectedPin === 'winglet', 'clicking the winglet pin selects the winglet feature');
  check(s.preset === null, 'hotspot focus clears the active camera preset');
  check((await page.locator('#featureTitle').textContent()) === 'Blended winglet', 'feature card updates to the winglet story');
  await page.locator('#featureNext').click();
  await waitTween();
  s = await getState();
  check(s.featureId === 'cockpit', 'next arrow advances to the next feature');
  check((await page.locator('#featureTitle').textContent()) === 'Quiet-dark flight deck', 'card title matches the cockpit story');

  section('Flight environment & system toggles');
  await page.locator('.mode-btn[data-mode="flight"]').click();
  await waitFor('window.__C919__.getState().flightMix > 0.96');
  s = await getState();
  check(s.mode === 'flight' && s.gearTarget === 1 && s.fanTarget > 8 && s.fanTarget < 16, 'flight mode retracts gear and commands flight thrust without blade aliasing');
  await wait(250);
  const spinA = await snapshot();
  await wait(750);
  const spinB = await snapshot();
  check(spinB.jetFlowVisible === true, 'flight mode shows the white jet exhaust flow');
  check(Math.abs(spinB.fanAngle - spinA.fanAngle) > 0.05, 'flight mode visibly rotates the fan assembly');
  await waitFor('window.__C919__.snapshot().gear > 0.9');
  check((await page.locator('#toggleGear').isDisabled()) && (await page.locator('#toggleEngines').isDisabled()), 'gear and engine switches lock while in flight');
  check((await page.locator('body').getAttribute('class') || '').includes('is-flight'), 'body reflects flight environment');
  await screenshotIfWanted('desktop-flight.png');

  await page.evaluate(() => window.__C919__.selectHotspot('gear'));
  await waitFor('window.__C919__.getState().flightMix < 0.04', 40000);
  await waitTween();
  await waitFor('window.__C919__.snapshot().gear < 0.12', 40000);
  s = await getState();
  check(s.mode === 'hangar' && s.featureId === 'gear' && s.gearDown === true, 'inspecting landing gear returns to hangar and lowers gear');
  check(!(await page.locator('#toggleGear').isDisabled()), 'gear switch unlocks on the ground');

  await page.locator('.toggle-row[for="toggleGear"] .switch').click();
  await wait(200);
  check((await getState()).gearDown === false, 'landing-gear switch retracts the gear on the ground');
  await waitFor('window.__C919__.snapshot().gear > 0.9', 40000);
  await page.locator('.toggle-row[for="toggleGear"] .switch').click();
  await wait(200);
  check((await getState()).gearDown === true, 'landing-gear switch can redeploy the gear');
  await waitFor('window.__C919__.snapshot().gear < 0.12', 40000);

  section('Camera dock, keyboard & interaction');
  await page.locator('#resetBtn').click();
  await waitTween();
  await blur();
  const beforeDrag = (await snapshot()).camera;
  await page.mouse.move(820, 420);
  await page.mouse.down();
  await page.mouse.move(930, 455, { steps: 6 });
  await page.mouse.up();
  await wait(350);
  const afterDrag = (await snapshot()).camera;
  check(Math.hypot(...afterDrag.map((v, i) => v - beforeDrag[i])) > 0.5, 'dragging on the canvas orbits the camera');
  check((await getState()).preset === null, 'manual orbit clears the active preset');

  const beforeZoom = (await snapshot()).camera;
  await page.mouse.move(820, 420);
  await page.mouse.wheel(0, -300);
  await wait(450);
  const afterZoom = (await snapshot()).camera;
  check(Math.hypot(...afterZoom.map((v, i) => v - beforeZoom[i])) > 0.1, 'mouse wheel zooms the camera');

  await page.locator('.view-btn[data-preset="overview"]').click();
  await waitTween();
  await blur();
  await page.keyboard.press('2');
  await waitTween();
  check((await getState()).preset === 'profile', 'key 2 selects the profile view');
  await page.keyboard.press('o');
  await wait(150);
  check((await getState()).autoRotate === true, 'key O toggles auto-orbit');
  check((await page.evaluate(() => window.__C919__.debug().controls.autoRotate)) === true, 'auto-orbit reaches OrbitControls');
  await page.keyboard.press('o');
  await page.keyboard.press('f');
  await waitFor('window.__C919__.getState().mode === "flight"');
  await page.keyboard.press('f');
  await waitFor('window.__C919__.getState().mode === "hangar"');
  await page.keyboard.press('r');
  await waitTween();
  await waitFor('window.__C919__.getState().flightMix < 0.04');
  s = await getState();
  check(s.livery === 'comac' && s.mode === 'hangar' && s.preset === 'overview' && s.gearDown && s.enginesOn, 'key R resets the experience');

  section('LEAP-1C Engine Lab');
  await page.locator('.inspect-btn[data-inspect="engine"]').click();
  await waitFor('window.__C919__.getState().engineLabOpen === true');
  try {
    await page.waitForFunction('!window.__C919__.getState().cameraTween', null, { timeout: 60000, polling: 200 });
  } catch {
    console.log('  ! Engine Lab camera tween did not finish in this slow headless run');
  }
  await wait(400);
  s = await getState();
  check(s.inspect === 'engine' && s.engineModule === 'fan', 'Engine Lab opens on the fan module');
  check((await page.locator('body').getAttribute('class') || '').includes('is-engine-lab'), 'body receives the Engine Lab class');
  check((await page.locator('#engineDock').isVisible()) && (await page.locator('#viewDock').isHidden()), 'Engine Lab dock replaces the camera dock');
  check((await page.locator('#featureTotal').textContent()) === '07' && (await page.locator('#featureTitle').textContent()) === 'Fan & spinner', 'feature card switches to engine module one of seven');
  check((await page.locator('.engine-hotspot.is-visible').count()) >= 4, 'engine module tags appear over the exploded engine');
  await screenshotIfWanted('engine-lab.png');

  await page.locator('.engine-module[data-engine-module="combustor"]').click();
  try {
    await page.waitForFunction('!window.__C919__.getState().cameraTween', null, { timeout: 60000, polling: 200 });
  } catch {
    console.log('  ! module camera tween did not finish in this slow headless run');
  }
  await wait(350);
  s = await getState();
  check(s.engineModule === 'combustor' && (await page.locator('#featureTitle').textContent()) === 'Annular combustor', 'Engine Lab module selection updates the story card');
  check((await page.locator('.engine-module[data-engine-module="combustor"]').getAttribute('aria-pressed')) === 'true', 'selected engine module reflects in the dock');
  await screenshotIfWanted('engine-lab-combustor.png');
  await page.locator('#engineExplodeBtn').click();
  check((await getState()).engineLabExploded === false, 'Engine Lab Explode control collapses the module stack');
  await page.locator('#enginePlayBtn').click();
  check((await getState()).engineLabPlaying === false && (await page.evaluate(() => window.__C919__.debug().engineLab.getPlaying())) === false, 'Engine Lab Pause control stops the mechanism');
  await page.locator('#engineAirflowBtn').click();
  check((await getState()).engineLabAirflow === false && (await page.evaluate(() => window.__C919__.debug().engineLab.getAirflow())) === false, 'Engine Lab Airflow control hides the flow particles');
  await page.locator('#inspectExit').click();
  await wait(450);
  s = await getState();
  check(s.engineLabOpen === false && s.inspect === 'exterior' && s.featureId === 'leap', 'leaving Engine Lab restores the aircraft, feature card and exterior mode');
  check(await page.evaluate(() => window.__C919__.debug().aircraft.root.visible === true), 'aircraft root is visible again after Engine Lab');
  await page.evaluate(() => window.__C919__.reset());
  await wait(250);

  section('Interior · cabin & flight deck');
  await page.locator('.inspect-btn[data-inspect="interior"]').click();
  await waitFor('window.__C919__.getState().inspect === "interior"');
  await waitTween(60000);
  let snap = await snapshot();
  check(snap.interior.zone === 'layout' && snap.interior.config === 'c164', 'Interior opens on the 164-seat China Eastern layout');
  check(snap.interior.seatCount === 164, 'cabin layout builds exactly 164 seats (8 J + 156 Y)');
  check(snap.interior.linerVisible && snap.interior.deckOpen, 'plan view shows the lining with the crown lifted off');
  check((await page.locator('body').getAttribute('class') || '').includes('is-interior'), 'body receives the interior class');
  check((await page.locator('#interiorDock').isVisible()) && (await page.locator('#viewDock').isHidden()), 'interior dock replaces the camera dock');
  check(await page.evaluate(() => { const m = window.__C919__.debug().aircraft.materials; return m.body.clippingPlanes.length === 2 && m.body.clipIntersection === true; }), 'crown clipping is applied to the fuselage skin');
  check((await page.locator('.interior-hotspot.is-visible').count()) >= 3, 'cabin zone tags appear over the plan view');
  await screenshotIfWanted('interior-cabin.png');
  for (const [id, seats] of [['c158', 158], ['c168', 168], ['c174', 174]]) {
    await page.locator(`.cabin-config[data-cabin-config="${id}"]`).click();
    await wait(200);
    check((await snapshot()).interior.seatCount === seats, `${seats}-seat layout rebuilds the cabin`);
  }
  await page.locator('.cabin-config[data-cabin-config="c164"]').click();
  await page.locator('.interior-zone[data-interior-zone="deck"]').click();
  await waitTween(60000);
  snap = await snapshot();
  check(snap.interior.zone === 'deck' && snap.interior.deckOpen === false, 'flight deck view keeps the cockpit roof on');
  check((await page.locator('#featureTitle').textContent()) === 'Two-crew flight deck', 'feature card switches to the flight deck');
  check(await page.evaluate(() => window.__C919__.debug().camera.fov > 50), 'cockpit views open up to a wide lens');
  check(snap.camera[0] > 15.9 && snap.camera[0] < 18.2 && Math.abs(snap.camera[2]) < 1.2, 'camera sits inside the flight deck');
  await screenshotIfWanted('interior-flight-deck.png');
  await page.locator('#featureNext').click();
  await waitTween(60000);
  snap = await snapshot();
  check((await getState()).interiorZone === 'pilot' && Math.abs(snap.camera[0] - 17.27) < 0.05 && Math.abs(snap.camera[2] + 0.53) < 0.05, 'card arrows step to the captain\'s eye point');
  await screenshotIfWanted('interior-pilot-view.png');
  await page.locator('#modeSwitch [data-mode="flight"]').click();
  await waitFor('window.__C919__.getState().flightMix > 0.98', 60000);
  s = await getState();
  check(s.mode === 'flight' && s.inspect === 'interior' && s.interiorZone === 'pilot', 'the sky can be flown from the pilot\'s seat');
  check(await page.evaluate(() => { const r = window.__C919__.debug().aircraft.root; return Math.abs(r.position.y) < 1e-6 && Math.abs(r.rotation.z) < 1e-6; }), 'airframe is held still around the cockpit camera');
  await screenshotIfWanted('interior-pilot-flight.png');
  await page.locator('.interior-zone[data-interior-zone="economy"]').click();
  await waitTween(60000);
  check((await getState()).mode === 'hangar', 'walking back into the cabin returns to the hangar');
  await page.locator('.interior-zone[data-interior-zone="panel"]').click();
  await waitTween(60000);
  check((await getState()).interiorZone === 'panel' && (await page.locator('.interior-hotspot.is-visible').count()) >= 1, 'instrument panel view shows its tags');
  await screenshotIfWanted('interior-displays.png');
  await page.keyboard.press('Escape');
  await waitFor('window.__C919__.getState().inspect === "exterior"');
  await waitTween(60000);
  check(await page.evaluate(() => { const d = window.__C919__.debug(); const m = d.aircraft.materials; return d.aircraft.parts.liner.visible === false && m.body.clippingPlanes.length === 0 && d.controls.minDistance > 8; }), 'Escape leaves the interior and restores skin, lining and camera limits');
  await page.keyboard.press('i');
  await waitFor('window.__C919__.getState().inspect === "interior"');
  check(true, 'I key opens the interior view');
  await page.keyboard.press('Escape');
  await waitFor('window.__C919__.getState().inspect === "exterior"');
  await page.keyboard.press('7');
  await waitFor('window.__C919__.getState().inspect === "interior" && window.__C919__.getState().interiorZone === "pilot"');
  await waitTween(60000);
  check(await page.evaluate(() => window.__C919__.debug().camera.fov > 60), 'key 7 jumps straight into the pilot view');
  await page.evaluate(() => window.__C919__.reset());
  await wait(300);
  check((await getState()).inspect === 'exterior', 'reset leaves the interior view');

  section('Flight controls & landing-gear mechanism');
  await page.locator('label[for="toggleControls"]').click();
  await wait(200);
  check((await page.locator('#controlDock').isVisible()) && (await page.locator('#viewDock').isHidden()), 'Flight controls dock replaces the camera dock');
  check((await page.locator('#featureTitle').textContent()) === 'Fly-by-wire control surfaces', 'feature card explains the control surfaces');
  check((await page.locator('.flap-btn').count()) === 5, 'flap lever has five detents');
  await page.locator('.flap-btn[data-flaps="4"]').click();
  await waitFor('window.__C919__.snapshot().controls.actual.flap > 37.9', 60000);
  check(await page.evaluate(() => { const w = window.__C919__.debug().aircraft.parts.wings.controls; return w.length === 2 && w.every((s) => s.flaps.length === 2 && s.slats.length === 5 && s.spoilers.length === 5 && s.aileron) && w[0].flaps[0].pivot.quaternion.w < 0.96 && w[0].flaps[0].pivot.position.x < w[0].flaps[0].pivot.userData.hinge.origin.x - 0.3; }), 'flaps FULL: Fowler flaps travel aft and rotate on both wings');
  check(await page.evaluate(() => window.__C919__.debug().aircraft.parts.wings.controls[0].slats[0].pivot.quaternion.w < 0.99), 'slats extend with the flaps');
  await page.locator('#speedbrakeBtn').click();
  await waitFor('window.__C919__.snapshot().controls.actual.speedbrake > 0.99', 30000);
  check(await page.evaluate(() => window.__C919__.debug().aircraft.parts.wings.controls.every((s) => s.spoilers.every((p) => p.pivot.quaternion.w < 0.97))), 'speedbrake raises every spoiler panel');
  await page.locator('.flap-btn[data-flaps="0"]').click();
  await page.locator('#speedbrakeBtn').click();
  await page.evaluate(() => window.__C919__.setStick(1, -1));
  await page.evaluate(() => window.__C919__.setRudder(1));
  await waitFor('(() => { const a = window.__C919__.snapshot().controls.actual; return a.roll > 0.99 && a.pitch < -0.99 && a.yaw > 0.99 && a.flap < 0.1; })()', 60000);
  check(await page.evaluate(() => { const w = window.__C919__.debug().aircraft.parts.wings.controls; const a = w[0].aileron.quaternion; const b = w[1].aileron.quaternion; return Math.abs(a.z) > 0.05 && Math.sign(a.z) === -Math.sign(b.z); }), 'ailerons deflect in opposite directions');
  check(await page.evaluate(() => { const t = window.__C919__.debug().aircraft.parts.empennage.userData.controls; return t.elevators.every((e) => e.quaternion.w < 0.995) && t.rudder.quaternion.w < 0.98; }), 'elevators and rudder follow the stick and pedals');
  await page.evaluate(() => { window.__C919__.setStick(0, 0); window.__C919__.setRudder(0); });
  await page.keyboard.press('k');
  check(Boolean((await getState()).controlDemo), 'key K starts the control check');
  await page.keyboard.press('k');
  check((await getState()).controlDemo === null, 'key K again stops it');
  await page.keyboard.press(']');
  check((await getState()).flaps === 1, 'key ] moves the flap lever one detent');
  await page.keyboard.press('[');
  await page.locator('#controlExitBtn').click();
  await wait(200);
  check((await page.locator('#viewDock').isVisible()) && (await page.locator('#featureTitle').textContent()) !== 'Fly-by-wire control surfaces', 'closing the dock restores the camera dock and feature card');
  check(await page.evaluate(() => { const g = window.__C919__.debug().aircraft.gear; const mid = { ...g.set(0.5, 0) }; const leg = g.mains[0].root.children[0].rotation.x; const noseLeg = g.nose.root.children[0].rotation.z; const up = { ...g.set(1, 0) }; const down = { ...g.set(0, 0) }; return mid.doors > 0.99 && mid.travel > 0.4 && mid.travel < 0.6 && leg > 0.5 && noseLeg > 0.5 && up.doors === 0 && up.travel === 1 && down.doors === 0 && down.travel === 0; }), 'gear sequence: doors open, legs travel on their trunnions, doors close');
  check(await page.evaluate(() => { const g = window.__C919__.debug().aircraft.gear; g.set(1, 0); const box = new (window.__C919__.debug().Box3)().setFromObject(g.mains[0].root.children[0]); g.set(0, 0); return box.min.y > 1.5 && box.max.y < 3.6 && box.min.z > 0.4; }), 'stowed main wheels lie in the belly between the keel and the cabin floor');
  await page.evaluate(() => window.__C919__.reset());
  await wait(300);

  section('Flight simulator');
  const simState = () => page.evaluate(() => window.__C919__.sim.state());
  await page.locator('#simStartBtn').click();
  await wait(500);
  let sm = await simState();
  check(sm.active && sm.phase === 'takeoff' && sm.flight.onGround && sm.flight.x > 0 && sm.flight.x < 200, 'simulator starts lined up on runway 36');
  check((await page.locator('body').getAttribute('class')).includes('is-sim') && (await page.locator('#simHud').isVisible()) && (await page.locator('#simDock').isVisible()), 'instrument strip, radio, coach and dock are shown');
  check((await page.locator('#viewDock').isHidden()) && (await page.locator('#studioPanel').isHidden()) && (await page.locator('.left-rail').isHidden()), 'the study UI steps aside');
  check(await page.evaluate(() => { const d = window.__C919__.debug(); return window.__C919__.getState().mode === 'flight' && d.camera.far > 50000 && d.scene.getObjectByName('simulator-world').visible; }), 'the airfield world is in the scene under a far horizon');
  await waitFor('document.querySelectorAll("#simLog .sim-twr").length >= 1', 20000);
  check(/cleared for take-off/.test(await page.locator('#simLog').textContent()), 'the tower clearance appears as a caption');
  check((await page.locator('#simSteps li').count()) >= 4 && (await page.locator('#simTerms dt').count()) >= 4, 'the coach lists what to do and explains the terms');
  await page.keyboard.press(']');
  check((await getState()).flaps === 1, 'key ] sets flaps in the simulator');
  await page.keyboard.down('=');
  await waitFor('window.__C919__.sim.state().flight.throttle > 0.3', 30000);
  await page.keyboard.up('=');
  check(true, 'holding = pushes the thrust levers forward');
  await page.keyboard.down('ArrowLeft');
  await waitFor('window.__C919__.snapshot().controls.command.roll < -0.9', 20000);
  await page.keyboard.up('ArrowLeft');
  await waitFor('Math.abs(window.__C919__.snapshot().controls.command.roll) < 0.01', 20000);
  check(true, 'arrow keys move the stick and it springs back');
  await page.keyboard.press('p');
  check((await simState()).paused === true, 'P pauses the flight');
  await page.keyboard.press('p');
  await page.keyboard.press('v');
  await waitFor('window.__C919__.getState().inspect === "interior" && window.__C919__.getState().interiorZone === "pilot"');
  check((await simState()).active, 'V moves to the captain\'s seat without leaving the flight');
  await page.keyboard.press('v');
  await waitFor('window.__C919__.getState().inspect === "exterior"');
  await page.keyboard.press('Backspace');
  await page.keyboard.press('u');
  sm = await simState();
  check(sm.autopilot && sm.flight.time < 1 && sm.flight.v < 1, 'Backspace restarts on the runway and U hands over to the autopilot');
  await page.evaluate(() => window.__C919__.sim.advance(140));
  sm = await simState();
  check(!sm.flight.onGround && sm.flight.y > 800 && ['crosswind', 'downwind'].includes(sm.phase) && (await getState()).gearDown === false, 'the autopilot takes off, raises the gear and joins the circuit');
  await page.evaluate(() => window.__C919__.sim.advance(520));
  sm = await simState();
  check(sm.ended === 'done' && sm.phase === 'done' && sm.flight.touchdown.onRunway && sm.flight.touchdown.sink < 1.9, 'it follows the tower round the circuit and lands on the runway');
  check((await page.locator('#simResult').isVisible()) && /landing/i.test(await page.locator('#simResult h3').textContent()) && (await page.locator('#simResult dd').count()) === 4, 'the debrief card reports touchdown rate, speed and position');
  await screenshotIfWanted('flight-sim-debrief.png');
  await page.keyboard.press('Escape');
  await wait(500);
  check(await page.evaluate(() => { const d = window.__C919__.debug(); const r = d.aircraft.root.rotation; return !window.__C919__.sim.state().active && window.__C919__.getState().mode === 'hangar' && d.camera.far === 900 && r.x === 0 && r.z === 0 && !d.scene.getObjectByName('simulator-world').visible; }), 'Esc leaves the simulator and restores the hangar');
  check((await page.locator('#viewDock').isVisible()) && !(await page.locator('body').getAttribute('class')).includes('is-sim'), 'the study UI returns');
  await page.evaluate(() => window.__C919__.reset());
  await wait(300);

  section('About dialog');
  await page.locator('#aboutBtn').click();
  await wait(250);
  check(await page.locator('#aboutDialog').evaluate((d) => d.open === true), 'About & sources opens the native dialog');
  check((await page.locator('#sourceList a').count()) === 4, 'four public sources are listed');
  await page.keyboard.press('Escape');
  await wait(250);
  check((await page.locator('#aboutDialog').evaluate((d) => d.open)) === false, 'Escape closes the dialog');

  section('Tablet / slide-over studio');
  await page.setViewportSize({ width: 900, height: 760 });
  await wait(600);
  await waitTween();
  check(await page.locator('#studioToggle').isVisible(), 'Studio button appears on tablet widths');
  await page.locator('#studioToggle').click();
  await waitFor("getComputedStyle(document.getElementById('studioPanel')).visibility === 'visible'");
  await wait(200);
  check((await page.locator('body').getAttribute('class') || '').includes('studio-open'), 'Studio opens as a slide-over');
  check(await page.locator('#studioPanel').isVisible(), 'slide-over studio is visible');
  await page.locator('#studioClose').click();
  await wait(400);
  check(!((await page.locator('body').getAttribute('class') || '').includes('studio-open')), 'Studio closes from its close button');

  section('Mobile layout');
  await page.setViewportSize({ width: 390, height: 844 });
  await wait(700);
  await waitTween();
  check(await page.locator('#studioToggle').isVisible(), 'Studio button is visible on a phone-sized screen');
  const layout = await page.evaluate(() => {
    const card = document.getElementById('featureCard').getBoundingClientRect();
    const dock = document.getElementById('viewDock').getBoundingClientRect();
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      cardLeft: card.left,
      cardRight: card.right,
      cardBottom: card.bottom,
      dockBottom: dock.bottom,
      dockTop: dock.top,
    };
  });
  check(layout.scrollWidth <= layout.innerWidth + 1, 'mobile page has no horizontal overflow');
  check(layout.cardLeft >= 0 && layout.cardRight <= layout.innerWidth + 1, 'feature card fits the phone viewport');
  check(layout.cardBottom <= layout.dockTop + 1, 'feature card sits above the camera dock');
  check((await snapshot()).hotspotVisibility.leap === true, 'aircraft and hotspots remain in the mobile frame');
  await screenshotIfWanted('mobile-hero.png');
  await page.locator('#studioToggle').click();
  await waitFor("getComputedStyle(document.getElementById('studioPanel')).visibility === 'visible'");
  await wait(200);
  check(await page.locator('#studioPanel').isVisible(), 'mobile studio slide-over opens');
  await page.locator('[data-livery="chinaEastern"]').click();
  await wait(250);
  check((await getState()).livery === 'chinaEastern', 'livery can be changed in the mobile studio');
  await page.locator('.mode-btn[data-mode="flight"]').click();
  await waitFor('window.__C919__.getState().flightMix > 0.96', 40000);
  check((await getState()).mode === 'flight', 'flight mode can be enabled on mobile');
  await page.locator('#studioClose').click();
  await wait(400);
  check(!((await page.locator('body').getAttribute('class') || '').includes('studio-open')), 'mobile studio closes cleanly');
  await page.locator('.view-btn[data-preset="profile"]').click();
  await waitTween();
  check((await getState()).preset === 'profile', 'mobile camera dock switches to profile view');
  await screenshotIfWanted('mobile-flight-profile.png');

  await page.setViewportSize({ width: 1440, height: 900 });
  await wait(600);
  await waitTween();
  await page.locator('#brandHome').click();
  await waitTween();
  await waitFor('window.__C919__.getState().flightMix < 0.04');
  s = await getState();
  check(s.mode === 'hangar' && s.livery === 'comac' && s.preset === 'overview', 'brand click resets the full experience');

  if (standalonePath && existsSync(standalonePath)) {
    section('Standalone offline build');
    const fileUrl = pathToFileURL(standalonePath).href;
    await page.goto(`${fileUrl}?check=${Date.now()}`, { waitUntil: 'load', timeout: 30000 });
    await page.waitForFunction('window.__C919_READY__ === true', null, { timeout: 90000 });
    await wait(800);
    const offline = await page.evaluate(() => ({
      protocol: location.protocol,
      remoteResources: performance
        .getEntriesByType('resource')
        .map((r) => r.name)
        .filter((u) => u.startsWith('http://') || u.startsWith('https://')),
      ready: window.__C919__.getState().ready,
      title: document.getElementById('featureTitle')?.textContent,
    }));
    check(offline.protocol === 'file:', 'standalone HTML opens directly from disk');
    check(offline.ready === true, 'standalone viewer initialises from file://');
    check(offline.remoteResources.length === 0, 'standalone viewer makes no external runtime requests');
    check(offline.title === 'LEAP-1C turbofan', 'standalone feature content is present');
  } else if (standalonePath) {
    check(false, `standalone file exists at ${standalonePath}`);
  }

  check(errors.length === 0, `no browser console errors (${errors.length})`);

  console.log(`\nAll ${passed} checks passed.`);
} catch (err) {
  console.error(`\n${err.message}`);
  if (errors.length) console.error([...new Set(errors)].slice(0, 12).join('\n'));
  process.exitCode = 1;
} finally {
  if (cdpUrl) {
    // Over CDP, leave the tab open (headless Chrome stops rAF if the last tab is closed).
    process.exit(process.exitCode || 0);
  }
  await page.close().catch(() => {});
  await browser.close().catch(() => {});
}
