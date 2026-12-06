import { t, translateTree, switchLang, restoreReadingPosition, lang } from './i18n/i18n.js';
import { startNetwork } from './background/network.js';
import { resolveJurisdiction, faceModuleAllowed } from './geo.js';
import { checkFacePipeline, initFacePipeline, inferFaceWitness, FaceRefusal } from './model/face-pipeline.js';
import { FACE_CONFIG } from './model/config.js';
import { REGIONS } from './regions.js';
import { ILLUSTRATIVE_CASE as CASE } from './fixtures/illustrative-case.js';
import { stackedBar, intervalCell, midpoints, halfWidths, score, placeLabels } from './ui/admixture.js';
import { karyogram } from './ui/karyogram.js';
import { parseSummary, classify, aggregate, DISPLAY, DISPLAY_LABELS, NOT_A_PLACE } from './dna/summary.js';
import { renderMap, legend, totals } from './dna/map.js';
import { readScreenshots } from './dna/ocr.js';
import { typewriter } from './ui/typewriter.js';
import { motionMode, cycleMotionMode, reducedMotion } from './motion.js';

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const num2 = (x) => (lang === 'es' ? x.toFixed(2).replace('.', ',') : x.toFixed(2));

// --- background -----------------------------------------------------------
const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ff4a1c';
startNetwork($('#crisol-net'), { accent });


// --- status + jurisdiction hook --------------------------------------------
resolveJurisdiction().then(async (j) => {
  const jur = $('#st-jur');
  jur.textContent = t(j.eu === true ? 'EU // DNA MAP ONLY' : j.eu === false ? 'NON-EU' : 'UNRESOLVED');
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
  $('#age-in').hidden = false;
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
  ['#age-big', '#age-hist', '#age-range', '#age-verdict'].forEach((x) => { $(x).innerHTML = ''; });
  lastFace = null;
  refreshMap();
  setFaceState('READY', ''); faceMsg(t('RESULT DISCARDED.'));
});
// --- age reading ---------------------------------------------------------------
const AGE_BINS = FACE_CONFIG.age.bins;
const AGE_EDGES = AGE_BINS.map((b) => b.split(/[-+]/).filter(Boolean).map(Number));
const myAge = () => { const v = parseInt($('#my-age').value, 10); return v >= 18 && v <= 110 ? v : null; };
$('#adult').addEventListener('change', (e) => { $('#face-start').disabled = !e.target.checked; });
$('#my-age').addEventListener('input', () => { if (lastFace) renderAge(lastFace.age); });

function ageHist(age, mine) {
  const n = AGE_BINS.length, bw = 30, h = 56, top = 6;
  const max = Math.max(...age.probs);
  const lo = AGE_EDGES.findIndex((e) => e[0] === age.range[0]);
  const hi = age.range[1] == null ? n - 1 : AGE_EDGES.findIndex((e) => e[1] === age.range[1]);
  let out = '';
  age.probs.forEach((p, i) => {
    const bh = Math.max(1, (p / max) * (h - top));
    out += `<rect class="bar${i >= lo && i <= hi ? ' in' : ''}" x="${i * bw + 2}" y="${h - bh}" width="${bw - 4}" height="${bh}"><title>${AGE_BINS[i]}: ${Math.round(p * 100)}%</title></rect>`;
    out += `<text class="lbl-t" x="${i * bw + bw / 2}" y="${h + 10}">${AGE_BINS[i]}</text>`;
  });
  if (mine != null) {
    const i = Math.max(0, AGE_EDGES.findIndex((e) => mine >= e[0] && (e[1] == null || mine <= e[1])));
    const [a, b] = AGE_EDGES[i];
    const frac = b == null ? 0.5 : (mine - a + 0.5) / (b - a + 1);
    const x = i * bw + frac * bw;
    out += `<line class="you" x1="${x}" x2="${x}" y1="0" y2="${h}"/><text class="you-t" x="${x}" y="${h + 20}">${esc(t('YOU'))} ${mine}</text>`;
  }
  return `<svg class="age-hist" viewBox="0 -2 ${n * bw} ${h + 24}" role="img" aria-label="${esc(t('Machine confidence by age range'))}">${out}</svg>`;
}

function renderAge(age) {
  const mine = myAge();
  const range = age.range[1] == null ? `${age.range[0]}+` : `${age.range[0]}–${age.range[1]}`;
  $('#age-big').innerHTML = `≈ ${age.expected} ${esc(t('years'))}<small>${esc(t('MOST LIKELY'))} ${age.bin} · ${Math.round(age.binProb * 100)}%</small>`;
  $('#age-hist').innerHTML = ageHist(age, mine);
  $('#age-range').textContent = `${t('80% of its confidence falls between')} ${range}. ${t('In the lab its typical error was about')} ${lang === 'es' ? String(age.maeYears).replace('.', ',') : age.maeYears} ${t('years, the same for every group.')}`;
  if (mine == null) {
    $('#age-verdict').textContent = t('Type your age above to score this reading.');
  } else {
    const off = Math.abs(mine - age.expected);
    const inside = mine >= age.range[0] && (age.range[1] == null || mine <= age.range[1]);
    $('#age-verdict').innerHTML = `${esc(t('Your age'))}: ${mine}. ${esc(t('Off by'))} <b>${off} ${esc(t(off === 1 ? 'year' : 'years'))}</b>, ${esc(t(inside ? 'inside its 80% range.' : 'outside its 80% range.'))}`;
  }
}

function renderFaceResult(w) {
  renderAge(w.age);
  const half = Object.fromEntries(Object.entries(w.intervals).map(([k, [lo, hi]]) => [k, (hi - lo) / 2]));
  $('#face-bar').innerHTML = stackedBar(w.point, { blur: half });
  const rows = REGIONS.filter((r) => w.intervals[r.id][1] >= 1);
  $('#face-table').innerHTML = `<tr><th>${t('REGION')}</th><th class="num">${t('MACHINE')}</th><th class="num">${t('RANGE')}</th></tr>` +
    rows.map((r) => `<tr><td><i class="sw" data-shade="${r.shade}"></i>${esc(t(r.label))}</td><td class="num">${w.point[r.id]}</td><td class="num">${w.intervals[r.id][0]}–${w.intervals[r.id][1]}</td></tr>`).join('');
  document.querySelectorAll('#face-table .sw[data-shade]').forEach((el) => { el.style.background = el.dataset.shade; });
  placeLabels($('#face-result'));
  $('#face-result').hidden = false;
  lastFace = w;
  refreshMap();
  typewriter($('#face-result'));
}

// --- step 3: DNA summary -> map --------------------------------------------
// The user's own percentages, grouped into broad regions. In memory only, never stored.
let dnaRows = [];
let mapMode = 'dna';
let lastFace = null; // the step-1 result, in memory only
const pctFmt = (v) => (lang === 'es' ? String(+v.toFixed(1)).replace('.', ',') : String(+v.toFixed(1)));

function regionOptions(selected) {
  const opts = DISPLAY.map((c) => `<option value="${c}"${c === selected ? ' selected' : ''}>${esc(t(DISPLAY_LABELS[c]))}</option>`);
  return `<option value=""${selected ? '' : ' selected'}>${esc(t('— not recognised —'))}</option>${opts.join('')}`;
}

function renderRows() {
  $('#dna-rows').innerHTML = `<tr><th>${t('YOUR REPORT')}</th><th class="num">%</th><th>${t('GROUPED AS')}</th><th class="num">${t('USE')}</th></tr>`
    + dnaRows.map((r, i) => `<tr class="${r.include ? '' : 'off'}${r.code ? '' : ' unk'}">
        <td>${esc(r.label)}${r.auto === 'parent' ? ` <span class="acc">${esc(t('(groups other lines)'))}</span>` : ''}${r.auto === 'conflict' || r.conflict ? ` <span class="acc">${esc(t('(contradicts another line)'))}</span>` : ''}</td>
        <td class="num">${r.approx ? '&lt;1' : pctFmt(r.pct)}</td>
        <td><select data-i="${i}" aria-label="${esc(t('Region for'))} ${esc(r.label)}">${regionOptions(r.code)}</select></td>
        <td class="num"><input type="checkbox" data-i="${i}" ${r.include ? 'checked' : ''} aria-label="${esc(t('Use this line'))}"></td>
      </tr>`).join('');
}

function refreshMap() {
  if (!dnaRows.length) return;
  const { sums, total } = aggregate(dnaRows);
  const faceOk = Boolean(lastFace);
  const useFace = mapMode === 'face' && faceOk;
  const values = useFace ? lastFace.point : sums;
  const { world, europe, max } = renderMap(values, useFace ? 'face' : 'dna');
  $('#map-world').innerHTML = world;
  $('#map-europe').innerHTML = europe;
  $('#map-legend').innerHTML = legend(max);
  $('#map-totals').innerHTML = totals(values, useFace ? 'face' : 'dna');
  document.querySelectorAll('#map-legend [style-bg]').forEach((el) => { el.style.background = el.getAttribute('style-bg'); });
  const chips = useFace ? [] : [...NOT_A_PLACE, 'UNK'].filter((k) => sums[k] > 0)
    .map((k) => `<span class="chip"><b>${pctFmt(sums[k])}%</b> ${esc(t(k === 'UNK' ? 'Not recognised: pick a region below' : DISPLAY_LABELS[k]))}</span>`);
  $('#map-chips').innerHTML = chips.length ? `<span class="lbl">${t('NOT A PLACE ON THE MAP')}</span>${chips.join('')}` : '';
  $('#map-note').textContent = useFace
    ? t('What the machine said about your face in step 1. It lights Europe as one block: a face cannot split it.')
    : mapMode === 'face'
      ? t('Run the machine in step 1 to see what the face says.')
      : [`${t('Total of the lines in use')}: ${pctFmt(total)}%.`,
        Math.abs(total - 100) > 2 ? t(total > 102 ? 'Over 100%: are these screenshots from two different tests? Map one report at a time.' : 'It should be close to 100%: check the lines below.') : '',
        dnaRows.duplicates ? `${t('Repeated lines counted once (overlapping screenshots)')}: ${dnaRows.duplicates}.` : '',
        dnaRows.some((r) => r.auto === 'conflict') ? t('Some lines appear twice with different numbers: the first is used, the other is unticked. Choose which one is right.') : '',
      ].filter(Boolean).join(' ');
  $('#map-note').classList.toggle('acc', !useFace && Math.abs(total - 100) > 2);
  $('#dna-state').textContent = t('MAPPED');
}

$('#dna-form').addEventListener('submit', (e) => {
  e.preventDefault();
  dnaRows = classify(parseSummary($('#dna-text').value));
  if (!dnaRows.length) {
    $('#dna-state').textContent = t('NO LINES FOUND');
    $('#dna-map-wrap').hidden = true;
    return;
  }
  renderRows();
  $('#dna-map-wrap').hidden = false;
  refreshMap();
  typewriter($('#dna-map-wrap'));
  $('#dna-map-wrap').scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
});
$('#dna-shot').addEventListener('change', async (e) => {
  const files = [...e.target.files];
  e.target.value = ''; // the files aren't kept around
  if (!files.length) return;
  const msg = $('#dna-msg');
  const setMsg = (text, alert = false) => { msg.textContent = text; msg.classList.toggle('acc', alert); };
  $('#dna-state').textContent = t('READING');
  try {
    const text = await readScreenshots(files, ({ stage, progress, index, count }) => {
      setMsg(stage === 'loading'
        ? `${t('LOADING THE TEXT READER')}… ${Math.round(progress * 100)}%`
        : `${t('READING SCREENSHOT')} ${index + 1}/${count}…`);
    });
    if (!text) { setMsg(t('NO TEXT FOUND IN THE SCREENSHOT.'), true); $('#dna-state').textContent = t('EMPTY'); return; }
    const box = $('#dna-text');
    box.value = box.value.trim() ? `${box.value.trim()}\n${text}` : text;
    $('#dna-form').requestSubmit();
    setMsg(t('READ. CHECK THE NUMBERS AGAINST YOUR REPORT: TEXT RECOGNITION CAN MISREAD A DIGIT. YOU CAN EDIT THE TEXT AND MAP IT AGAIN.'));
  } catch (err) {
    setMsg(`${t('COULD NOT READ THE SCREENSHOT: ')}${String(err && err.message || err).toUpperCase()}`, true);
    $('#dna-state').textContent = t('EMPTY');
  }
});
$('#dna-clear').addEventListener('click', () => {
  $('#dna-msg').textContent = '';
  $('#dna-text').value = '';
  dnaRows = [];
  ['#dna-rows', '#map-world', '#map-europe', '#map-legend', '#map-totals', '#map-chips'].forEach((s) => { $(s).innerHTML = ''; });
  $('#dna-map-wrap').hidden = true;
  $('#dna-state').textContent = t('EMPTY');
});
$('#dna-rows').addEventListener('change', (e) => {
  const i = Number(e.target.dataset.i);
  if (!Number.isInteger(i) || !dnaRows[i]) return;
  if (e.target.tagName === 'SELECT') dnaRows[i].code = e.target.value || null;
  if (e.target.type === 'checkbox') { dnaRows[i].include = e.target.checked; if (dnaRows[i].auto === 'parent') dnaRows[i].auto = ''; }
  renderRows();
  refreshMap();
});
document.querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => {
  mapMode = b.dataset.mode;
  document.querySelectorAll('.seg-btn').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
  refreshMap();
}));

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
    m += `<span role="cell" class="mx-cell${hit ? '' : ' miss'}" data-w="${esc(t(w.label.toUpperCase()))}">${svg}<b>${lo}–${hi}</b></span>`;
  }
  m += `</div>`;
}
const scores = cols.map((w) => score(w.intervals, CASE.dna.regions));
m += `<div class="mx-row mx-foot" role="row"><span role="rowheader">COVERAGE</span><span></span>${scores
  .map((s, i) => `<span role="cell" class="${s.hits < s.n ? 'acc' : ''}" data-w="${esc(t(cols[i].label.toUpperCase()))}">${s.hits}/${s.n}</span>`)
  .join('')}</div>`;
m += `<div class="mx-row mx-foot" role="row"><span role="rowheader">SHARPNESS</span><span></span>${scores
  .map((s, i) => `<span role="cell" data-w="${esc(t(cols[i].label.toUpperCase()))}"><i class="meter"><i data-pct="${(s.sharpness * 100).toFixed(1)}"></i></i>${num2(s.sharpness)}</span>`)
  .join('')}</div>`;
m += `<div class="mx-row mx-foot mx-notes" role="row"><span role="rowheader">READING</span><span></span>${cols
  .map((w) => `<span role="cell" data-w="${esc(t(w.label.toUpperCase()))}">${esc(w.note)}</span>`)
  .join('')}</div>`;
$('#matrix').innerHTML = m;
$('#matrix').style.setProperty('--wcols', String(cols.length)); // one column per witness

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
langBtn.addEventListener('click', () => {
  // results live in memory only, so a reload clears them: ask first
  if ((lastFace || dnaRows.length) && !window.confirm(t('Switching language reloads the page and clears your result (it is never stored). Continue?'))) return;
  switchLang();
});
translateTree(); // after everything above has rendered, before the typing starts
// The first screen types slower and in sequence, like a terminal printing a case file;
// the rest of the page types fast so nobody waits.
const HERO_PACE = { msPerChar: 26, maxBlockMs: 2600, staggerMs: 420, maxDelayMs: 3200, perBlock: { h1: 60 } };
const motionBtn = $('#motion-toggle');
motionBtn.textContent = motionMode().toUpperCase();
motionBtn.addEventListener('click', () => {
  motionBtn.textContent = cycleMotionMode().toUpperCase();
  typewriter(); // if motion was just enabled, type what hasn't been typed yet
});
typewriter($('#thesis'), HERO_PACE);
typewriter();
restoreReadingPosition();
