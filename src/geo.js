// Jurisdiction hook: decides whether the face module may be offered.
//
// EU AI Act art. 5(1)(g) prohibits biometric categorisation that infers race or
// ethnic origin, free use included. In the EU we serve the surname module only.
//
// NOT IMPLEMENTED YET. Real geoblocking must happen at the edge (CDN / server
// geo header), not in this script: client-side checks are trivially bypassed and
// the face model must never even be downloaded in the EU. This module is only the
// UI side of that decision.
//
// Dev preview: append ?jurisdiction=eu (or =other) to the URL.

/** @typedef {{ eu: boolean | null, source: 'edge' | 'preview' | 'unknown' }} Jurisdiction */

/** @returns {Promise<Jurisdiction>} */
export async function resolveJurisdiction() {
  const preview = new URLSearchParams(location.search).get('jurisdiction');
  if (preview === 'eu') return { eu: true, source: 'preview' };
  if (preview === 'other') return { eu: false, source: 'preview' };

  // TODO(geoblock): read the decision the edge made, e.g. a <meta name="crucible-jurisdiction">
  // injected by the CDN, or a same-origin /geo endpoint. Never call a third-party
  // geo-IP service from the browser.
  const meta = document.querySelector('meta[name="crucible-jurisdiction"]');
  if (meta && meta.content) return { eu: meta.content === 'eu', source: 'edge' };

  return { eu: null, source: 'unknown' };
}

/** Face module is offered only when we positively know we are outside the EU. */
export function faceModuleAllowed(j) {
  return j.eu === false;
}
