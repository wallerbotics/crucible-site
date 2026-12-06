import { t, translateTree, switchLang, lang } from './i18n/i18n.js';
import { startNetwork } from './background/network.js';
import { resolveJurisdiction, faceModuleAllowed } from './geo.js';
import { checkFacePipeline, initFacePipeline, inferFaceWitness, FaceRefusal } from './model/face-pipeline.js';
import { REGIONS } from './regions.js';
import { ILLUSTRATIVE_CASE as CASE } from './fixtures/illustrative-case.js';
import { stackedBar, intervalCell, midpoints, halfWidths, score, placeLabels } from './ui/admixture.js';
import { karyogram } from './ui/karyogram.js';
import { typewriter } from './ui/typewriter.js';
import { motionMode, cycleMotionMode } from './motion.js';

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const num2 = (x) => (lang === 'es' ? x.toFixed(2).replace('.', ',') : x.toFixed(2));

// --- background -----------------------------------------------------------
const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ff4a1c';
startNetwork($('#crisol-net'), { accent });


// --- status + jurisdiction hook --------------------------------------------
resolveJurisdiction().then(async (j) => {
  const jur = $('#st-jur');
  jur.textContent = t(j.eu === true ? 'EU // SURNAME ONLY' : j.eu === false ? 'NON-EU' : 'UNRESOLVED');
  if (j.source === 'preview') jur.textContent += t(' (PREVIEW)');
  if (j.source === 'timezone') jur.textContent += t(' (BY TIME ZONE)');
  jur.title = j.source === 'timezone' ? t('Best-effort: guessed from your time zone, not real geolocation.') : '';
  document.body.dataset.jurisdiction = j.eu === true ? 'eu' : j.eu === false ? 'other' : 'unknown';
  $('#eu-banner').hidden = j.eu !== true;
  if (!faceModuleAllowed(j)) {
    setFaceState(j.eu === true ? 'NOT OFFERED' : 'UNAVAILABLE', 'Not offered: jurisdiction is EU or unknown.');
    return; // never load the model
  }
  const avail = await checkFacePipeline();
  if (!avail.available) {
    if (avail.code === 'NOT_DEPLOYED') { setFaceState('NOT DEPLOYED', avail.reason); return; }
    setFaceState('UNSUPPORTED BROWSER', avail.reason);
    faceMsg(t(avail.reason).toUpperCase(), true); // say why, in plain words, instead of a dead button
    return;
  }
  setFaceState('READY', '');
  $('#face-actions').hidden = false;
});

// --- step 1: live face -------------------------------------------------------
function setFaceState(text, title) {
  for (const el of [$('#face-state'), $('#st-face')]) {
    if (!el) continue;
    el.textContent = t(text);
    el.title = t(title || '');
  }
}
const faceMsg = (text, isAlert = false) => {
  const el = $('#face-msg');
  el.textContent = text; // callers pass already-translated text
  el.classList.toggle('acc', isAlert);
};
let stream = null;
function stopCamera() {
  if (stream) stream.getTracks().forEach((t) => t.stop());
  stream = null;
  const v = $('#vf-video');
  v.pause(); v.srcObject = null; v.hidden = true;
  $('#vf').classList.remove('live');
  $('#vf-txt').textContent = t('CAMERA OFF');
  $('#face-start').hidden = false; $('#face-run').hidden = true; $('#face-stop').hidden = true;
}
$('#face-start').addEventListener('click', async () => {
  $('#face-start').disabled = true;
  try {
    await initFacePipeline((step) => faceMsg(`${t(step)}…`));
    faceMsg(t('REQUESTING CAMERA…'));
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false,
    });
    const v = $('#vf-video');
    v.srcObject = stream; v.hidden = false;
    await v.play();
    $('#vf').classList.add('live');
    $('#vf-txt').textContent = '';
    $('#face-start').hidden = true; $('#face-run').hidden = false; $('#face-stop').hidden = false;
    setFaceState('LIVE', '');
    faceMsg(t('FACE THE CAMERA, GOOD LIGHT, NOTHING COVERING YOUR FACE.'));
  } catch (e) {
    stopCamera();
    faceMsg(e && e.name === 'NotAllowedError' ? t('CAMERA PERMISSION DENIED.') : `${t('COULD NOT START: ')}${String(e.message || e).toUpperCase()}`, true);
  } finally {
    $('#face-start').disabled = false;
  }
});
$('#face-stop').addEventListener('click', () => { stopCamera(); setFaceState('READY', ''); faceMsg(''); });
$('#face-run').addEventListener('click', async () => {
  $('#face-run').disabled = true;
  faceMsg(t('RUNNING…'));
  try {
    const w = await inferFaceWitness($('#vf-video'));
    stopCamera(); // one frame is all it needs; the camera goes off right away
    setFaceState('DONE', '');
    renderFaceResult(w);
    faceMsg(`${t('DONE')} // ${w.backend.toUpperCase()} // ${w.modelVersion.toUpperCase()}`);
  } catch (e) {
    faceMsg(e instanceof FaceRefusal ? t(e.message).toUpperCase() : `${t('ERROR: ')}${String(e.message || e).toUpperCase()}`, true);
  } finally {
    $('#face-run').disabled = false;
  }
});
$('#face-discard').addEventListener('click', () => {
  $('#face-result').hidden = true;
  $('#face-bar').innerHTML = ''; $('#face-table').innerHTML = '';
  setFaceState('READY', ''); faceMsg(t('RESULT DISCARDED.'));
});
function renderFaceResult(w) {
  const half = Object.fromEntries(Object.entries(w.intervals).map(([k, [lo, hi]]) => [k, (hi - lo) / 2]));
  $('#face-bar').innerHTML = stackedBar(w.point, { blur: half });
  const rows = REGIONS.filter((r) => w.intervals[r.id][1] >= 1);
  $('#face-table').innerHTML = `<tr><th>${t('REGION')}</th><th class="num">${t('MACHINE')}</th><th class="num">${t('RANGE')}</th></tr>` +
    rows.map((r) => `<tr><td><i class="sw" data-shade="${r.shade}"></i>${esc(t(r.label))}</td><td class="num">${w.point[r.id]}</td><td class="num">${w.intervals[r.id][0]}–${w.intervals[r.id][1]}</td></tr>`).join('');
  document.querySelectorAll('#face-table .sw[data-shade]').forEach((el) => { el.style.background = el.dataset.shade; });
  placeLabels($('#face-result'));
  $('#face-result').hidden = false;
  typewriter($('#face-result'));
}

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
      <p class="lbl"><span>${esc(w.label.toUpperCase())}</span><span class="${s.hits < s.n ? 'acc' : ''}">${t('COV')} ${s.hits}/${s.n} // ${t('SHARP')} ${num2(s.sharpness)}</span></p>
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
    m += `<span role="cell" class="mx-cell${hit ? '' : ' miss'}" data-w="${esc(w.label.toUpperCase())}">${svg}<b>${lo}–${hi}</b></span>`;
  }
  m += `</div>`;
}
const scores = cols.map((w) => score(w.intervals, CASE.dna.regions));
m += `<div class="mx-row mx-foot" role="row"><span role="rowheader">COVERAGE</span><span></span>${scores
  .map((s, i) => `<span role="cell" class="${s.hits < s.n ? 'acc' : ''}" data-w="${esc(cols[i].label.toUpperCase())}">${s.hits}/${s.n}</span>`)
  .join('')}</div>`;
m += `<div class="mx-row mx-foot" role="row"><span role="rowheader">SHARPNESS</span><span></span>${scores
  .map((s, i) => `<span role="cell" data-w="${esc(cols[i].label.toUpperCase())}"><i class="meter"><i data-pct="${(s.sharpness * 100).toFixed(1)}"></i></i>${num2(s.sharpness)}</span>`)
  .join('')}</div>`;
m += `<div class="mx-row mx-foot mx-notes" role="row"><span role="rowheader">READING</span><span></span>${cols
  .map((w) => `<span role="cell" data-w="${esc(w.label.toUpperCase())}">${esc(w.note)}</span>`)
  .join('')}</div>`;
$('#matrix').innerHTML = m;

document.querySelectorAll('#matrix .sw[data-shade]').forEach((el) => { el.style.background = el.dataset.shade; });
document.querySelectorAll('.meter [data-pct]').forEach((el) => { el.style.width = `${el.dataset.pct}%`; });
placeLabels(document);

// --- fig. 1 ------------------------------------------------------------------
const narrow = window.matchMedia('(max-width: 820px)');
const drawKaryogram = () => { $('#karyogram').innerHTML = karyogram(undefined, undefined, narrow.matches ? 11 : 22); };
narrow.addEventListener('change', drawKaryogram);
drawKaryogram();

// --- motion toggle + terminal-style labels -----------------------------------
const langBtn = $('#lang-toggle');
langBtn.textContent = lang === 'es' ? 'ES' : 'EN';
langBtn.addEventListener('click', switchLang);
translateTree(); // after everything above has rendered, before the typing starts
const motionBtn = $('#motion-toggle');
motionBtn.textContent = motionMode().toUpperCase();
motionBtn.addEventListener('click', () => {
  motionBtn.textContent = cycleMotionMode().toUpperCase();
  typewriter(); // if motion was just enabled, type what hasn't been typed yet
});
typewriter();
