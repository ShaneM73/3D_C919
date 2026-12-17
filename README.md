# C919 — Interactive Airframe Study

**Live interactive site:** <https://shanem73.github.io/3D_C919/> · **Repository:** <https://github.com/ShaneM73/3D_C919>

A real-time, browser-based 3D portrait of the **COMAC C919** narrowbody airliner: a fully procedural
Three.js model with a three-livery studio, six design stories, six camera views, a hangar-to-flight
environment change, and a technical inspection bay. No pre-baked mesh, no remote assets, no network
connection required.

![C919 Interactive Airframe Study — hangar overview](docs/screenshots/hero.png)

## Open it

### Option 1 — just open the viewer (recommended)

Open **[C919-3D-Study.html](C919-3D-Study.html)** in a current desktop or mobile browser.
It is one self-contained file (CSS, JavaScript, procedural artwork and fonts fallbacks all inlined),
so it works straight from disk with no server, install or internet connection.

On Windows, double-click **[Open-C919.cmd](Open-C919.cmd)** to launch that file in a real Chrome/Edge
window. **Do not judge the app from a file-card or editor preview pane** — many such previewers render
HTML as a static document and disable JavaScript and WebGL. If you see a non-interactive page there,
open the file in Chrome or Edge instead (or use the local preview URL below).

### Option 2 — run the local preview

With Node.js 22+ and pnpm:

```powershell
pnpm install
pnpm build       # bundles src/ -> dist/, then refreshes C919-3D-Study.html
pnpm serve       # http://127.0.0.1:4173/
```

`node tools/serve.mjs` does the same as `pnpm serve` if pnpm is not on your PATH.
The modular entry point is [index.html](index.html), which loads `dist/c919.js` and `dist/c919.css`.

## What you can do

- **Orbit a procedural C919** — drag to rotate, scroll/pinch to zoom, right-drag to pan. Zoom-to-cursor
  and damped controls keep close inspection fluid.
- **Explore six design stories** — numbered hotspots on the aircraft (or the arrows/dots on the feature
  card) focus the LEAP-1C engine, blended winglet, quiet-dark flight deck, landing gear, six-abreast cabin
  and supercritical wing.
- **Switch liveries live** — `COMAC Prototype` (B-001A, 2017), `China Eastern` (B-919A, 2022), and the
  original `Cloud Brocade / 云锦` concept. Fuselage art, fin decals, winglets, engine cowls and belly
  fairing all recolour together.
- **Change environments** — `Hangar` is a dark studio with a lit display ring; `In flight` lifts the
  gear, spins the fans with a gold spinner cue, streams white jet-exhaust traces, banks gently into a
  procedural cloudscape and broadens the orbit range.
- **Operate the systems** — retract/deploy the landing gear on the ground, start/stop the engines,
  enable auto-orbit, or reset the whole experience.
- **Fly the control surfaces** — a Flight controls dock with the flap lever (0 / 1 / 2 / 3 / FULL), the
  speedbrake, a stick pad and the rudder. Fowler flaps run aft and rotate, slats extend, spoilers rise,
  ailerons, elevators and rudder follow the stick. A one-click control check runs the whole sequence, and
  in flight the aircraft banks, pitches and yaws in answer.
- **Watch the landing gear work** — bay doors open, the legs swing on their trunnions with folding braces,
  stroking actuators and scissoring torque links, the wheels stow in the belly and the doors close again.
- **Fly it** — a flight simulator inside the In flight world: line up on runway 36 of a made-up airfield,
  take off, follow the tower round a left-hand circuit and land. The tower speaks and is captioned, your
  readbacks and the co-pilot's call-outs are included, and a coach panel says what to do next and explains
  every term. Press `U` and the autopilot demonstrates the whole flight.
- **Seven camera presets** — Overview, Profile, Planform, Flight deck, Empennage, Gear view and a
  Pilot view from the captain's seat.
- **Technical inspection bay** — five one-click modes in the Studio: **Exterior**, **X-Ray**, **Exploded**,
  **Cutaway**, and the dedicated **Engine Lab**.
- **X-Ray** — a Fresnel hologram shader turns the skin into translucent cyan glass, exposing cabin frames,
  six-abreast seats, flight deck, overhead bins, cargo ULDs, wing spars/ribs and the engine compressor,
  combustor and turbine stack inside both nacelles.
- **Exploded view** — radome, tail cone, empennage, port/starboard wings, two LEAP-1C engines, wing-body
  fairing and landing gear fly apart while the centre fuselage becomes an exposed cabin and structure.
  Tracked callout labels name each piece.
- **Cutaway** — a clipping plane opens the near side of the fuselage, showing the cabin, cockpit, bins, cargo holds
  and structural ribs in place; the outer skin closes again when you exit.
- **LEAP-1C Engine Lab** — a dedicated seven-module teardown (Fan & spinner, Booster, HP compressor,
  annular Combustor, HP turbine, LP turbine, Exhaust & bypass duct) with rotating spools, pulsing combustion
  glow, animated bypass/core airflow particles, clickable module tags, a story card per module, and
  Explode / Pause-Play / Airflow controls. Press `Space` to pause, `Esc` to exit.
- **Interior · cabin & flight deck** — lifts the crown off the cabin to show the seat map, and lets you
  sit in the flight deck. Twelve zones (five cabin, seven flight deck) each have a camera, a tag and a story
  card. The Pilot view puts you at the captain's eye point; switch to `In flight` and the sky is outside.
  Switch between COMAC's 158 / 164 / 168 / 174-seat layouts; the 164-seat two-class cabin is the one
  China Eastern flies (8 business 2-2 + 156 economy 3-3).
- **Works responsively** — editorial rail + Studio slide-over on tablets; a compact bottom card, icon dock
  and off-canvas Studio on phones, with portrait-aware camera framing.
- **Open the About & sources dialog** for accuracy notes, controls, public references and disclaimers.

### Controls at a glance

| Action | Mouse / touch | Keyboard |
| --- | --- | --- |
| Orbit | Drag | — |
| Zoom / pan | Scroll or pinch / right-drag | — |
| Camera views | Dock buttons | `1` Overview · `2` Profile · `3` Planform · `4` Flight deck · `5` Empennage · `6` Gear view · `7` Pilot view |
| Inspect features | Aircraft pins, dots or ‹ › arrows | Tab to a pin, then Enter |
| Landing gear (hangar) | Studio switch | `G` |
| Flight controls dock | Studio switch | — |
| Stick (roll / pitch) | Drag the stick pad | Hold `A` `D` / `W` `S` |
| Rudder | Drag the rudder slider | Hold `,` `.` |
| Flap lever | Dock buttons 0 · 1 · 2 · 3 · FULL | `[` up · `]` down a detent |
| Speedbrake / control check | Dock buttons | `B` / `K` |
| Flight simulator | Studio → Flight simulator | see the simulator section |
| Hangar / flight | Studio segmented control | `F` |
| Auto-orbit | Studio switch | `O` |
| Reset everything | Reset button or brand | `R` |
| X-Ray / exploded / cutaway | Studio → Technical Inspection | `X` / `E` / `C` |
| Engine Lab | Studio → Engine Lab | `L` |
| Interior (cabin & flight deck) | Studio → Interior | `I` |
| Pause mechanism (Engine Lab) | Dock → Pause | `Space` |
| Close dialog / Studio | ✕ button or backdrop | `Esc` |

## Flight mode

![C919 in flight above the clouds](docs/screenshots/flight.png)

![C919 in flight — profile view with fan spinners and white exhaust trails](docs/screenshots/flight-profile.png)

The cloud layer, sun glow, lighting, fog and gentle aircraft motion are all generated in the browser.
Fans keep turning visibly (the flight spool runs at a non-aliasing speed with a gold spiral spinner cue),
white dual-stream jet exhaust plumes and vapor particles stream from both engines, nav lights pulse, and
the gear folds away as flight mode settles in.

## Aircraft reference data

Geometry is laid out in metres from publicly documented dimensions. X runs nose(+) to tail(−), Y is up,
and Z is spanwise.

| Reference | Value used |
| --- | --- |
| Overall length | 38.90 m |
| Wingspan | 35.80 m |
| Tail height | 11.95 m |
| Main-wheel track | 7.62 m |
| Wheelbase | 13.47 m |
| Nose wheel to nose | 5.28 m |
| Engine centreline offset from fuselage centreline | 6.13 m |
| Engine intake to nose | 12.08 m |
| Fuselage width × height | 3.96 m × 4.166 m |
| Wing area / sweep | ≈129 m² gross (126 m² reference), 25° quarter-chord, 28° leading edge |
| Wing taper / dihedral | 0.246 reference taper, cranked trailing edge, 5° dihedral |
| Winglet | Blended, ~55° cant; tip 5.5 m above ground; wing proper ≈33.6 m span |
| Nacelle | 2.5 m diameter × 5.2 m long, 0.73 m ground clearance |
| Lower fuselage (belly fairing) clearance | 1.54 m |
| Main / nose tyres | ≈1.17 m (46 × 17R20 class) / ≈0.76 m; 8.98 m outer main-wheel span |
| Cabin floor / door sill above ground | 3.46 m |
| Passenger doors and windows | L1/R1 and L2/R2 doors, two overwing exits per side, 41 windows per side at 0.53 m pitch, stations measured from a side photograph of B-001A |
| Seating | 158–192 seats, typically 3–3 in economy |
| Range, STD / ER | 4,075 km / 5,555 km |
| Powerplant | 2 × CFM LEAP-1C, 31,000 lbf max take-off thrust, 78 in fan |
| Flight deck | 5 × 15.4 in displays, integrated sidestick, quiet-dark design |

The wing is a lofted supercritical-style aerofoil with 24-point sections, aft-loaded camber, washout and
a cranked planform: a straight 28° leading edge, an unswept inboard trailing edge out to a kink just
outboard of the engine, and a ~17° outboard trailing edge. Its reference geometry (126 m², aspect ratio
9.4, taper 0.246, 25° quarter-chord sweep) follows the C919 entry in the CHN-T1 benchmark paper, and the
gross area is close to COMAC's 129.15 m². The blended winglet is a circular-arc blend out of the 5°
dihedral plane into a short sail canted ~55°, solved so its tip lands at the 35.80 m span and the
5.49 m tip ground clearance listed in the ACAP. The fuselage is a 156-ring variable-radius loft of the
official 3.96 m × 4.166 m section whose radome side profile is fitted to COMAC's official three-view, with an
upswept tail cone and APU nozzle. The LEAP-1C nacelle follows Safran/Nexcelle's 2.5 m × 5.2 m
figures, and the shallow belly fairing matches the ACAP's 1.54 m lower-fuselage clearance. The vertical fin,
stabilisers, LEAP-1C nacelles, 18-blade fan rotors, pylons and tricycle undercarriage are all generated
from code.

The cockpit glazing follows the C919's four-pane arrangement: two large windshields that nearly meet at
the crown with a narrow centre post, plus one broad side window per pilot. The China Eastern titles are
drawn upright and in reading order on both sides of the forward fuselage.

The nose geometry follows the measured outline from the COMAC C919 three-view in the RSOI (figure 1):
the diameter tapers as a gentle superellipse-like curve, the 5.2 m nose is longer and slimmer than a
hemispherical cap, and its centreline droops about 0.80 m at the tip. The two windshields meet over this
sloping crown with a thin centre post.

![China Eastern nose detail — measured C919 radome profile, four-pane glazing and readable titles](docs/screenshots/nose-detail.png)

## Interior: cabin layouts and flight deck

![Cabin plan view — 164-seat two-class layout](docs/screenshots/interior-cabin.png)

![Sitting in the C919 flight deck](docs/screenshots/interior-flight-deck.png)

**Cabin.** The interior mode lifts the crown off above the window belt so you can see the floor plan.
Seats are built from the published pitches on COMAC's cabin-layout slide:

| Layout | Business (2-2) | Economy (3-3) |
| --- | --- | --- |
| 158 · two-class | 8 @ 38 in | 150 @ 32 in |
| 164 · two-class (China Eastern, first delivery) | 8 @ 41 in | 156 @ 30 in |
| 168 · single-class | — | 168 @ 32 in |
| 174 · single-class | — | 174 @ 30 in |

COMAC lists a 192-seat high-density layout too; it isn't modelled because its pitch isn't published.
Economy uses 18 in seats with an 18.5 in middle seat, as COMAC showed on the C919 cabin mock-up. Rows
next to the two overwing exits on each side open up a passage of at least 13 in (0.33 m), as Type III
exits require. The forward galley and lavatory sit behind the flight-deck door. Two lavatories sit
ahead of the L2/R2 doors and the aft galley sits ahead of the rear pressure bulkhead, which makes three
lavatories in total. A lining inside the fuselage carries the windows and the door and exit outlines.

**Flight deck.** Rebuilt from a wide-angle photograph of a delivered aircraft. The windshield and side
windows were re-measured from a side photograph of B-001A, and the pilots' eye point sits where it does
on the aircraft: just behind the A-pillars, 1.26 m above the floor, with about 15° of view down over the
nose. Inside:

- Four 15.4 in displays edge to edge under the glareshield — each outer one pairs a primary flight
  display with an information window, the inner pair show engine/system data and the navigation map —
  with the standby instrument and the gear lever between them.
- The fifth display low in the centre, between two multifunction keyboards with trackballs.
- A lofted glareshield carrying the flight control panel, a display control panel for each pilot and
  the master warning and caution lights.
- A pedestal drawn as legended panels: radio tuning panels either side of the thrust levers, the
  speedbrake lever, engine start selectors and flap lever, audio panels and trim, reversionary panel,
  third radio, parking brake, cockpit-door and ram-air-turbine switches.
- An overhead panel in three columns with white flow lines joining square push-buttons, red guarded
  switches and ivory paddle switches.
- Tan leather seats under grey sheepskin, beige side consoles with dark tops, side-stick on a ribbed
  boot, steering tiller, oxygen-mask box, headset, cup holder and an EFB on an arm by each side window.
- Shrouded rudder-pedal units, ceiling grab handles, a standby compass on the centre post and a folded
  observer seat.

Knobs, paddles, guards and keys are real instanced geometry standing on the panels; legends and flow
lines are drawn on. The side-stick and the flap, speedbrake and gear levers move with the controls.
The seats are shown slid back on their rails, as they are parked for boarding.

![The captain's view in flight](docs/screenshots/pilot-view.png)

Display contents, switch legends and furniture sizes are representative, not COMAC drawings.

## Flight simulator

![Final approach from the captain's seat: ILS diamonds, PAPI and the runway ahead](docs/screenshots/flight-sim-approach.png)

Studio → **Flight simulator** puts the aircraft on the threshold of runway 36 at Yunjin, a made-up
airfield with a 3,400 m runway, approach lights, a PAPI, a tower and farmland to the horizon. One exercise
is built in — a ten-minute circuit:

| Step | The tower says | You fly |
| --- | --- | --- |
| Take-off | cleared for take-off, runway heading, climb 3,000 ft | flaps 2, full thrust, rotate at 136 kt, gear up |
| Climbing turn | turn left heading 270 | 25° of bank, flaps up as speed builds |
| Downwind | turn left heading 180, speed 210 kt | level at 3,000 ft parallel to the runway |
| Descend | descend 2,000 ft, speed 180 kt | thrust back, flaps 1 |
| Base | turn left heading 090 | flaps 2 |
| Intercept | turn left heading 030, cleared ILS runway 36 | capture the localizer, then the glide slope |
| Final | cleared to land | gear down, flaps FULL, 138 kt, flare at 30 ft |

| Key | Does |
| --- | --- |
| `S` `↓` / `W` `↑` | nose up / nose down |
| `A` `←` / `D` `→` | bank left / right |
| `=` / `-` (hold) | more / less thrust |
| `,` `.` or `Q` `E` | rudder; nose-wheel steering on the ground |
| `]` / `[` | flaps out / in one step |
| `G` · `B` · `Space` | landing gear · speedbrakes · wheel brakes (hold) |
| `V` · `U` | cockpit ↔ outside view · autopilot demo |
| `T` · `M` | ask the tower to say again · voice on/off |
| `P` · `Backspace` · `Esc` | pause · restart on the runway · leave |

The dock repeats the essentials for touch screens: a thrust lever, flap, gear, spoiler and brake buttons
and a stick pad.

**How it flies.** A point-mass flight model integrates lift, drag, thrust and weight at 120 Hz. The
control law is fly-by-wire in style: the stick commands pitch rate and roll rate, the attitude holds when
you let go, bank beyond 33° eases back and an angle-of-attack protection lowers the nose before the stall.
The control surfaces you see are the ones the model reads, so the wing, the tail, the cockpit levers and
the flight path always agree. On the ground there is rolling friction, braking, nose-wheel steering and
rotation; landings are judged on sink rate, attitude and where the wheels touch. Flaps change lift, drag
and stall speed; gear and spoilers add drag; the engines take a couple of seconds to spool.

**Radio and terms.** The tower's phraseology follows standard ICAO radiotelephony in simplified form:
every instruction is one heading, altitude or speed, each is read back, and the tower repeats itself if it
is not being followed. Abandon an approach with full thrust and it clears you for another circuit. Voice
uses the browser's built-in speech synthesis, so it depends on the voices installed on your system;
captions are always shown. The coach explains QNH, headings, V-speeds, the circuit legs, ILS, PAPI, flare,
go-around and more, in English with the Chinese term alongside.

![Climbing left turn after take-off](docs/screenshots/flight-sim-takeoff.png)

The aircraft numbers are plausible for a C919-sized twin (66 t, 129 m², 2 × 137.9 kN; VR 136 kt, approach
138 kt) but are not COMAC performance data, and the airfield, tower and flight numbers on the radio are
fictional. It is a learning toy, not a training device.

`pnpm check:flight` flies the whole exercise in Node with the autopilot as test pilot and checks lift-off
speed, circuit order, level-off, touchdown point and sink rate, plus three bad arrivals.

## Flight controls and landing gear

![Flaps FULL, speedbrakes out and full right stick](docs/screenshots/flight-controls.png)

The wing, tailplane and fin are lofted in spanwise pieces, with the trailing edge left out wherever
something moves. Each surface is its own closed solid on a hinge line:

| Surface | Per wing / tail | Motion |
| --- | --- | --- |
| Fowler flaps | 2 (split at the trailing-edge kink) | run aft up to half a flap chord, then rotate to 38° |
| Slats | 5 | slide forward and down, nose-down up to 27° |
| Spoilers | 5 (inboard one is ground-only) | up to 48° as speedbrakes; outer four also assist roll |
| Aileron | 1 | ±22°, drooping 5° with full flap |
| Elevators | 2 | 26° up, 17° down |
| Rudder | 1 (carries its share of the fin artwork) | ±28° |

The aft half of each flap-track fairing rides on the flap. Flap and slat angles per detent, deflection
limits and actuator rates are representative values for this class of aircraft.

![Main legs half-way up with the bay doors open](docs/screenshots/landing-gear.png)

The landing gear is a mechanism, not a fade. Each leg is a rigid body on its trunnion and the rest is
solved from the leg angle every frame:

- the folding side brace (main) and drag brace (nose) are two-bar linkages between a lug on the airframe
  and a lug on the leg — the knee is the intersection of two circles;
- the retraction actuator is a cylinder and chrome ram stretched between its two pins;
- the torque links scissor across the shock strut, which extends 0.22 m when the weight comes off;
- the sequence is doors open → legs travel → doors close, in about seven seconds.

The twin-wheel main legs swing 74° inboard and lay their wheels flat, one above the other, between the
keel and the cabin floor; a door on each leg closes the channel under the wing root and a keel-hinged
door closes the belly. The nose leg swings 88° forward; its two aft doors are linked to the leg and stay
open while it is down, the two forward doors close again.

## More screenshots

| Cloud Brocade concept livery | Planform view |
| --- | --- |
| ![Cloud Brocade livery](docs/screenshots/brocade.png) | ![Planform camera view](docs/screenshots/planform.png) |

### Technical inspection & Engine Lab

| X-Ray: structure under the skin | Exploded: separable components |
| --- | --- |
| ![X-Ray inspection mode](docs/screenshots/xray.png) | ![Exploded aircraft view](docs/screenshots/exploded.png) |

| Cutaway: cabin and flight deck in place | LEAP-1C Engine Lab: seven-module teardown |
| --- | --- |
| ![Cutaway view](docs/screenshots/cutaway.png) | ![LEAP-1C Engine Lab](docs/screenshots/engine-lab.png) |

![Annular combustor close-up in Engine Lab](docs/screenshots/engine-combustor.png)

![Mobile layout](docs/screenshots/mobile-hero.png)

## Under the hood

- **Three.js r180 / WebGL 2**, bundled with esbuild into an IIFE so the viewer also works from `file://`.
- **Procedural artwork:** liveries, windows, doors, cockpit glazing, registration, fin decals and panel
  seams are drawn into HTML canvases at runtime: 4096 × 1024 fuselage maps and 768 × 1024 fin decals per
  livery, plus floor/pad, cloud, sun and glow textures.
- **Interior model:** 15 fuselage frames and 12 stringers, a 26-row six-abreast seat layout built from
  instanced meshes, overhead bins, cargo ULDs, a five-display flight deck, and wing spars/ribs tucked
  beneath the skin. Flight-deck panels are canvas artwork with instanced knobs, paddles, guards and keys.
- **Shared fuselage loft:** one module gives the section at any station, so the skin, the lining, the
  painted doors and windows, the cockpit window frames and the gear doors all agree.
- **Control surfaces:** a slab lofter cuts any chord range out of an aerofoil over any span, with crisp
  cut faces and a rounded nose; hinge helpers rotate about arbitrary (swept, dihedral) hinge lines.
- **Landing gear:** two-bar linkage solver, pin-to-pin actuators and a door sequencer driven by one
  0–1 gear position. A second, complete 18-blade fan + compressor/combustor/turbine stack lives inside each
  nacelle.
- **Inspection rendering:** a custom additive Fresnel `ShaderMaterial` for X-ray shells; local clipping
  planes + double-sided skin for the cutaway; eased world-space offsets for exploded assemblies; projected
  DOM callouts and module tags.
- **Engine Lab:** seven independently selectable module groups, counter-rotating rotor/stator blade
  instancing, three shafts (LP/HP), emissive annular combustor with pulsing point light and glow sprites,
  plus 180 additive airflow particles tracing the cold bypass stream and the hot core stream. All stage
  counts are illustrative and not a manufacturer bill of materials.
- **Materials:** `MeshPhysicalMaterial` clear-coated paint, satin metal, brushed fan blades, rubber tyres
  and chrome, lit by a PMREM `RoomEnvironment`, a six-degree key/fill/rim light rig, PCF soft shadows and
  ACES filmic tone mapping.
- **Interactions:** `OrbitControls` with zoom-to-cursor, damped motion and preset camera tweens. Hotspot
  pins are projected from 3D anchors and visibility-tested by raycasting plus UI-panel occlusion.
- **View composition:** a horizontal projection offset places the aircraft between the editorial rail
  and Studio panel without disturbing the orbit target; portrait screens use a wider lens and scaled
  camera poses.
- **Zero runtime requests:** the standalone build inlines every byte. System font stacks are used for
  the interface so there are no web-font downloads.

## Project map

```text
index.html                 modular page shell (loads dist/)
C919-3D-Study.html         single-file offline build
src/
  main.js                  scene, environment, camera, hotspots, state & event wiring
  aircraft.js              procedural airframe, materials, engine, lights, control and gear logic
  fuselage.js              fuselage loft shared by geometry and artwork
  control-surfaces.js      slab lofter and hinge helpers for flaps, slats, spoilers, ailerons, tail
  landing-gear.js          legs, linkages, actuators, bay doors and the retraction sequence
  flight-model.js          simulator physics, control law, read-outs and autopilot (no rendering)
  atc.js                   tower script, call-outs, glossary and debrief for the simulator exercise
  sim-world.js             simulator sky, ground, runway, lights, PAPI, tower and clouds
  sim.js                   simulator controller: HUD, radio captions and voice, keys, cameras
  engine-lab.js            standalone LEAP-1C Engine Lab mechanism & airflow
  textures.js              livery artwork, canvas maps, floor/sky textures
  interior.js              cabin layouts, galleys/lavs and bulkheads
  flight-deck.js           cockpit furniture, panels, seats, lighting and levers
  deck-art.js              cockpit surface textures, display art and the panel/part builders
  data.js                  reference specs, hotspots, liveries, cabin layouts, interior zones, copy
  styles.css               responsive UI, panels, hotspots, loader, About dialog
tools/
  build.mjs                esbuild bundle + standalone inline build
  inline.mjs               refresh standalone from existing dist/
  serve.mjs                small zero-dependency static preview server
  check.mjs                Playwright end-to-end browser checks
  sim-check.mjs            flies the simulator exercise in Node and checks the numbers
dist/                      built c919.js and c919.css
docs/screenshots/          screenshots used in this README
```

### Rebuild & verify

```powershell
pnpm build
pnpm inline
```

`tools/check.mjs` exercises the actual page in Chrome/Edge: initial render, all three liveries, X-ray /
exploded / cutaway transitions and material restoration, Engine Lab module selection / pause / airflow /
collapse, interior cabin layouts and flight deck, pin/card navigation, flight mode and gear sequencing, system switches, orbit drag, wheel zoom,
keyboard shortcuts, About dialog, tablet Studio slide-over, phone layout, reset, and the offline `file://`
build with zero external requests, plus the interior view (layout switching and seat counts, crown clipping,
flight-deck camera and lens, the pilot's eye point, flying from the cockpit, zone tags, exit), the flight
controls (dock, flap travel, slats, spoilers, opposite ailerons, elevators, rudder, control check, keys) and
the gear mechanism (door sequence, leg rotation, stowed-wheel envelope) and the flight simulator (start on
the runway, captions and coach, keys, pause, cockpit view, a full autopilot circuit to a landing, debrief,
clean exit). The final run passed **134 checks** with no console errors.

```powershell
# terminal 1
pnpm serve

# terminal 2
pnpm check
# optional: CHECK_SHOTS=docs/screenshots STANDALONE_PATH=C919-3D-Study.html pnpm check
```

If Node cannot spawn a browser (for example inside a strict sandbox), launch Chrome with
`--remote-debugging-port=9333` on the viewer URL and run the check with
`CDP_URL=http://127.0.0.1:9333 CDP_REUSE=1`.

## Accuracy, sources & credit

This is an independent visualisation and interactive illustration, **not** a certified engineering model.
Overall dimensions come from COMAC's public C919 documentation; small fittings, finishes, control-surface
definitions and some internal proportions are simplified or artistically inferred. Liveries are stylised
interpretations — the Cloud Brocade scheme is an original concept. C919, COMAC, China Eastern and other
marks belong to their respective owners; this project is not affiliated with, sponsored by or endorsed by
COMAC or China Eastern.

Cutaway frames, cabin fittings, wing ribs and engine stage counts are schematic illustrations chosen to make
the airframe and two-spool turbofan cycle legible; they are not manufacturing, maintenance or engineering
data. The LEAP-1C Engine Lab is an educational mechanism model, not a CFM drawing.

Public references consulted:

- COMAC — *C919 Ramp Servicing Operations Information (RSOI)*, overall dimensions & ground servicing data:
  <http://www.comac.cc/fujian/c919rsoi.pdf>
- COMAC — *C919 Aeroplane Characteristics for Airport Planning* (ACAP):
  <http://www.comac.cc/fujian/c919acap_cn.pdf>
- COMAC — *C919 Airport Operations Guide*:
  <http://www.comac.cc/fujian/C919zhinan.pdf>
- CCTV via Sina (3 May 2017) — C919 flight-deck glazing uses four large curved windshields rather than six:
  <https://news.sina.cn/gn/2017-05-03/detail-ifyexxhw2156866.d.html>
- Wikimedia Commons — China Eastern C919 final-approach photographs used as visual references for the
  nose paint layout, four-pane cockpit glazing and both-side livery lettering:
  <https://commons.wikimedia.org/wiki/File:China_Eastern_Airlines_Comac_C919_(B-919G)_on_final_approach_towards_SHA.jpg>
- CFM International — *The LEAP engine family* (LEAP-1C, 31,000 lbf, 78 in fan):
  <https://www.cfmaeroengines.com/leap>
- Safran — *COMAC C919 nacelles* (LEAP-1C integrated propulsion system, 2.5 m diameter, 5.2 m length):
  <https://www.safran-group.com/products-services/comac-c919-nacelles>
- *单通道客机气动标模CHN-T1设计* (design of the CHN-T1 single-aisle airliner benchmark model), Acta
  Aeronautica et Astronautica Sinica, 2018 — Table 1 C919 wing data (126 m², AR 9.396, taper 0.246,
  24.97° quarter-chord sweep):
  <https://html.rhhz.net/KQDLXXB/2018-03-505.htm>
- ICAO APAC AOP/SG/8 WP/26 — *The airport characteristics of C919* (8.98 m outer main-wheel span):
  <https://www.icao.int/sites/default/files/APAC/Meetings/2024/2024%20AOP-SG-8/3-Working%20Papers/WP26-AI9-THE-AIRPORT-CHARACTERISTICS-OF-C919.pdf>
- ICAO APAC AOP/SG/8 (2024) — COMAC presentation *The airport characteristics of C919*, cabin-layout
  slide (158 / 164 / 168 / 174 / 192 seats and pitches):
  <https://www.icao.int/sites/default/files/APAC/Meetings/2024/2024%20AOP-SG-8/3-Working%20Papers/WP26-THE-AIRPORT-CHARACTERISTICS-OF-C919-presentation.pdf>
- China News Service via Sohu (9 Dec 2022) — first delivered C919: 164 seats (8 business + 156 economy),
  five 15.4 in displays, integrated side-sticks, quiet-dark flight deck:
  <https://m.sohu.com/a/615567399_123753>
- Sina / Beijing News (Zhuhai 2010 mock-up) — "T" layout flight deck, side-stick, EFB on the side
  consoles, head-up display, 18.5 in middle economy seat: <https://finance.sina.cn/sa/2010-11-16/detail-ikftssan8968422.d.html>
- Sohu, *C919 驾驶舱目前最详细解读* — five displays in a T, standby instrument and gear lever in the centre,
  forward/aft overhead and pedestal contents: <https://www.sohu.com/a/259408587_374749>
- Aviation Week / ATW — C919 dual upward-hinging overwing exits:
  <https://atwonline.com/shownews/singapore-airshow/comac-shares-more-details-c919-family-configurations>
- Chinaflier forum, *详解C919驾驶舱* (photos by goneless and others) — flight-deck photographs used as the
  visual reference for colours and layout: <https://bbs.chinaflier.com/thread-241407-1-1.html>
- Public reporting on the delivered C919 flight deck (5 × 15.4 in displays, sidestick, quiet-dark design)
  and on the COMAC prototype / China Eastern liveries.

Built with [Three.js](https://threejs.org/) (MIT). UI copy, geometry, livery artwork and interaction design
were created for this study.
