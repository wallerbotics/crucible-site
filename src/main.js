import { startNetwork } from './background/network.js';
import { resolveJurisdiction, faceModuleAllowed } from './geo.js';
import { FACE_PIPELINE_STATUS } from './model/face-pipeline.js';
import { REGIONS } from './regions.js';
import { ILLUSTRATIVE_CASE as CASE } from './fixtures/illustrative-case.js';
import { stackedBar, intervalCell, midpoints, halfWidths, score, placeLabels } from './ui/admixture.js';
import { karyogram } from './ui/karyogram.js';

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// --- background -----------------------------------------------------------
const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ff4a1c';
startNetwork($('#crisol-net'), { accent, stageEl: $('#map-frame') });


// --- status + jurisdiction hook --------------------------------------------
$('#face-state').title = FACE_PIPELINE_STATUS.reason;
$('#st-face').title = FACE_PIPELINE_STATUS.reason;

resolveJurisdiction().then((j) => {
  const jur = $('#st-jur');
  jur.textContent = j.eu === true ? 'EU // SURNAME ONLY' : j.eu === false ? 'NON-EU' : 'UNRESOLVED';
  if (j.source === 'preview') jur.textContent += ' (PREVIEW)';
  document.body.dataset.jurisdiction = j.eu === true ? 'eu' : j.eu === false ? 'other' : 'unknown';
  $('#eu-banner').hidden = j.eu !== true;
  if (j.eu === true) $('#face-state').textContent = 'NOT OFFERED';
  // When the face pipeline exists, gate its loading on this:
  void faceModuleAllowed(j);
});

// --- step 2: grandparents (mock) ------------------------------------------
$('#gp-list').innerHTML = CASE.grandparents
  .map((g, i) => `<label><span>${g.side === 'P' ? 'PATERNAL' : 'MATERNAL'} ${i % 2 + 1}</span><input disabled placeholder="${esc(g.born)}"></label>`)
  .join('');

// --- step 3: DNA summary input (mock) -------------------------------------
$('#dna-in').innerHTML =
  `<tr><th>REGION</th><th class="num">%</th></tr>` +
  REGIONS.map((r) => `<tr><td><i class="sw" data-shade="${r.shade}"></i>${esc(r.label)}</td><td class="num"><input disabled inputmode="numeric" placeholder="${CASE.dna.regions[r.id]}"></td></tr>`).join('');
document.querySelectorAll('.sw[data-shade]').forEach((el) => { el.style.background = el.dataset.shade; });

// --- step 4: verdict bars ---------------------------------------------------
$('#ref-bar').innerHTML = stackedBar(CASE.dna.regions);
$('#witness-bars').innerHTML = CASE.witnesses
  .map((w) => {
    const s = score(w.intervals, CASE.dna.regions);
    return `<div class="wbar${w.id === 'face' ? ' is-face' : ''}">
      <p class="lbl"><span>${esc(w.label.toUpperCase())}</span><span class="${s.hits < s.n ? 'acc' : ''}">COV ${s.hits}/${s.n} // SHARP ${s.sharpness.toFixed(2)}</span></p>
      ${stackedBar(midpoints(w.intervals), { blur: halfWidths(w.intervals), labels: false, height: 10 })}
    </div>`;
  })
  .join('');

// --- verdict matrix ---------------------------------------------------------
const cols = CASE.witnesses;
let m = `<div class="mx-row mx-head" role="row"><span role="columnheader">REGION</span><span role="columnheader" class="num">DNA</span>${cols
  .map((w) => `<span role="columnheader">${esc(w.label.toUpperCase())}</span>`)
  .join('')}</div>`;
for (const r of REGIONS) {
  const ref = CASE.dna.regions[r.id];
  m += `<div class="mx-row" role="row"><span role="rowheader"><i class="sw" data-shade="${r.shade}"></i>${esc(r.label)}</span><span class="num" role="cell">${ref}</span>`;
  for (const w of cols) {
    const [lo, hi] = w.intervals[r.id];
    const { svg, hit } = intervalCell([lo, hi], ref);
    m += `<span role="cell" class="mx-cell${hit ? '' : ' miss'}">${svg}<b>${lo}–${hi}</b></span>`;
  }
  m += `</div>`;
}
const scores = cols.map((w) => score(w.intervals, CASE.dna.regions));
m += `<div class="mx-row mx-foot" role="row"><span role="rowheader">COVERAGE</span><span></span>${scores
  .map((s) => `<span role="cell" class="${s.hits < s.n ? 'acc' : ''}">${s.hits}/${s.n}</span>`)
  .join('')}</div>`;
m += `<div class="mx-row mx-foot" role="row"><span role="rowheader">SHARPNESS</span><span></span>${scores
  .map((s) => `<span role="cell"><i class="meter"><i data-w="${(s.sharpness * 100).toFixed(1)}"></i></i>${s.sharpness.toFixed(2)}</span>`)
  .join('')}</div>`;
m += `<div class="mx-row mx-foot mx-notes" role="row"><span role="rowheader">READING</span><span></span>${cols
  .map((w) => `<span role="cell">${esc(w.note)}</span>`)
  .join('')}</div>`;
$('#matrix').innerHTML = m;

document.querySelectorAll('#matrix .sw[data-shade]').forEach((el) => { el.style.background = el.dataset.shade; });
document.querySelectorAll('.meter [data-w]').forEach((el) => { el.style.width = `${el.dataset.w}%`; });
placeLabels(document);

// --- fig. 1 ------------------------------------------------------------------
$('#karyogram').innerHTML = karyogram();
