// ---------------------------------------------------------------------------
// Fuselage loft shared by the geometry and the artwork that is painted on it.
//
// Aircraft axes (metres): X = nose(+)/tail(-), Y = up, Z = starboard(+).
// (With X forward and Y up in a right-handed frame, +Z is the right-hand
// side of the aircraft: the captain sits at -Z.)
// ---------------------------------------------------------------------------

export const PLANE_LENGTH = 38.9;
export const L2 = PLANE_LENGTH / 2;
export const BODY_TAIL_X = -19.14;
export const TAIL_START_X = -9.7;
export const TAIL_FORM_END = -19.8;
export const NOSE_LEN = 5.2;
export const NOSE_X0 = L2 - NOSE_LEN;
export const FUS_CY = 4.06;
// Official fuselage section: 3.96 m wide × 4.166 m high.
export const FUS_RY = 2.083;
export const FUS_RZ = 1.98;

// Floor level. COMAC's airport-planning data put the passenger-door sill
// 3.46 m above the ground; the flight deck is on the same level.
export const FLOOR_Y = 3.46;

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// Elliptical section at station x: half-height ry, half-width rz, centre cy.
export function fuselageAt(x) {
  let ry = FUS_RY;
  let rz = FUS_RZ;
  let cy = FUS_CY;

  if (x > NOSE_X0) {
    const u = clamp((x - NOSE_X0) / NOSE_LEN);
    // Side-view outline measured from the COMAC C919 three-view (RSOI fig. 1):
    // the diameter follows a superellipse-like taper, while the centreline
    // droops about 0.80 m at the radome tip. This gives the longer, gently
    // sloping "shark nose" of the C919 rather than a spherical or ogive cone.
    const f = Math.pow(Math.max(0, 1 - Math.pow(u, 2.07)), 0.62);
    ry *= f;
    rz *= f;
    cy -= 0.8 * u * u;
  } else if (x < TAIL_START_X) {
    const p = clamp((TAIL_START_X - x) / (TAIL_START_X - TAIL_FORM_END));
    const f = Math.pow(Math.max(0, 1 - p), 0.6);
    ry *= f;
    rz *= f;
    cy += 1.25 * Math.pow(p, 1.65);
  }
  return { ry, rz, cy };
}

export function fuselageTopAt(x) {
  const p = fuselageAt(x);
  return p.cy + p.ry;
}

export function fuselageBottomAt(x) {
  const p = fuselageAt(x);
  return p.cy - p.ry;
}

// Half-width of the skin at station x and height y.
export function fuselageSideZAt(x, y) {
  const p = fuselageAt(x);
  const t = (y - p.cy) / p.ry;
  return p.rz * Math.sqrt(Math.max(0, 1 - t * t));
}

// Circumferential position of height y at station x, as a fraction of the
// half-girth: 0 = crown, 0.5 = widest point, 1 = keel. This is the vertical
// coordinate of the unwrapped fuselage artwork.
export function girthFracAt(x, y) {
  const p = fuselageAt(x);
  return Math.acos(clamp((y - p.cy) / p.ry, -1, 1)) / Math.PI;
}

// Point on the skin from station and girth fraction (side = ±1).
export function skinPoint(x, frac, side = 1, inset = 0) {
  const p = fuselageAt(x);
  const a = frac * Math.PI;
  return [x, p.cy + (p.ry - inset) * Math.cos(a), side * (p.rz - inset) * Math.sin(a)];
}
