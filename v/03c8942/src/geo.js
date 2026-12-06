// Jurisdiction hook: decides whether the face module may be offered.
//
// EU AI Act art. 5(1)(g) prohibits biometric categorisation that infers race or
// ethnic origin, free use included. In the EU only the DNA summary map is offered.
//
// Order of evidence:
//   1. An edge decision (<meta name="crucible-jurisdiction" content="eu|other">) injected
//      by a host that geolocates on the server. This is real geoblocking. Not available
//      on GitHub Pages.
//   2. BEST-EFFORT, used on GitHub Pages (decision 2026-12-06): the browser's time zone.
//      Any European zone (EU or not: over-blocking is the safe side) and the EU's outermost
//      regions count as EU. No network call. A VPN or a changed clock bypasses it, so it is
//      an interim measure, not compliance; move to an edge host before any real launch.
//   3. Unknown -> the face module is not offered (fail closed).
//
// Dev preview, localhost only: ?jurisdiction=eu or ?jurisdiction=other.

/** @typedef {{ eu: boolean | null, source: 'edge' | 'timezone' | 'preview' | 'unknown', detail?: string }} Jurisdiction */

const EU_NON_EUROPE_ZONES = new Set([
  'Atlantic/Canary', 'Atlantic/Madeira', 'Atlantic/Azores', 'Africa/Ceuta',
  'Asia/Nicosia', 'Asia/Famagusta',
  'America/Guadeloupe', 'America/Martinique', 'America/Cayenne', 'America/Marigot',
  'Indian/Reunion', 'Indian/Mayotte',
]);

const isLocalhost = () => ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);

/** @param {string} tz IANA time zone */
export function timeZoneLooksEU(tz) {
  return tz.startsWith('Europe/') || EU_NON_EUROPE_ZONES.has(tz) || tz === 'Arctic/Longyearbyen';
}

/** @returns {Promise<Jurisdiction>} */
export async function resolveJurisdiction() {
  if (isLocalhost()) {
    const preview = new URLSearchParams(location.search).get('jurisdiction');
    if (preview === 'eu') return { eu: true, source: 'preview' };
    if (preview === 'other') return { eu: false, source: 'preview' };
  }

  const meta = document.querySelector('meta[name="crucible-jurisdiction"]');
  if (meta && meta.content) return { eu: meta.content === 'eu', source: 'edge' };

  let tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { /* unknown */ }
  if (tz) return { eu: timeZoneLooksEU(tz), source: 'timezone', detail: tz };

  return { eu: null, source: 'unknown' };
}

/** Face module is offered only when we believe we are outside the EU. */
export function faceModuleAllowed(j) {
  return j.eu === false;
}
