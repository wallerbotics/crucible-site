import { t, translateTree, switchLang, restoreReadingPosition, onLangChange, lang } from './i18n/i18n.js';
import { startNetwork } from './background/network.js';
import { checkFacePipeline, initFacePipeline, inferFaceWitness, detectFaces, FaceRefusal, looksLikeGraphicsFailure, UNSUPPORTED_REASONS } from './model/face-pipeline.js';
import { FACE_CONFIG } from './model/config.js';
import { REGIONS } from './regions.js';
import { ILLUSTRATIVE_CASE as CASE } from './fixtures/illustrative-case.js';
import { stackedBar, intervalCell, midpoints, halfWidths, score, placeLabels } from './ui/admixture.js';
import { karyogram } from './ui/karyogram.js';
import { aggregate, DISPLAY, DISPLAY_LABELS, NOT_A_PLACE } from './dna/summary.js';
import { renderMap, totals, regionColor } from './dna/map.js';
import { initMapZoom } from './dna/map-zoom.js';
import { typewriter } from './ui/typewriter.js';
import { motionMode, cycleMotionMode, reducedMotion } from './motion.js';
import * as store from './store.js';

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const num2 = (x) => (lang === 'es' ? x.toFixed(2).replace('.', ',') : x.toFixed(2));

// --- background -----------------------------------------------------------
const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ff4a1c';
startNetwork($('#crisol-net'), { accent });


// --- face module availability -----------------------------------------------
(async () => {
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
})();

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
    if (e && e.name === 'NotAllowedError') faceMsg(t('CAMERA PERMISSION DENIED.'), true);
    else faceError(e, 'COULD NOT START: ');
  } finally {
    $('#face-start').disabled = false;
  }
});
function wipeStill() {
  clearFaceChoice();
  $('#vf').classList.remove('still');
  const c = $('#vf-still');
  if (!c) return;
  const ctx = c.getContext('2d');
  if (ctx) ctx.clearRect(0, 0, c.width, c.height);
  c.width = 0;
  c.height = 0;
  c.hidden = true;
}
function frameSource() {
  const still = $('#vf-still');
  if (still && !still.hidden && still.width > 0) return still;
  const video = $('#vf-video');
  if (video && !video.hidden && video.videoWidth > 0) return video;
  return null;
}
$('#face-stop').addEventListener('click', () => {
  stopCamera();
  wipeStill();
  $('#vf').classList.remove('live');
  $('#face-photo').parentElement.hidden = false;
  setFaceState('READY', '');
  faceMsg('');
});
$('#face-photo').addEventListener('change', async (e) => {
  const file = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!file) return;
  faceMsg(t('READING THE PHOTO IN THIS BROWSER…'));
  try {
    await initFacePipeline((step) => faceMsg(`${t(step)}…`));
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const maxSide = 1600;
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const w = Math.max(1, Math.round(bitmap.width * scale));
    const h = Math.max(1, Math.round(bitmap.height * scale));
    stopCamera();
    const c = $('#vf-still');
    c.width = w;
    c.height = h;
    c.getContext('2d').drawImage(bitmap, 0, 0, w, h);
    bitmap.close();
    c.hidden = false;
    // the framing oval guides someone at the camera; over a still it just hides the faces
    $('#vf').classList.add('live', 'still');
    $('#vf-txt').textContent = '';
    $('#face-start').hidden = true;
    $('#face-photo').parentElement.hidden = true;
    $('#face-run').hidden = false;
    $('#face-stop').hidden = false;
    setFaceState('PHOTO', '');
    await offerFaceChoice(c);
  } catch (err) {
    wipeStill();
    faceError(err, 'COULD NOT READ THAT PHOTO: ');
  }
});
$('#face-run').addEventListener('click', async () => {
  const source = frameSource();
  if (!source) { faceMsg(t('START THE CAMERA OR CHOOSE A PHOTO FIRST.'), true); return; }
  const fromPhoto = source.id === 'vf-still';
  $('#face-run').disabled = true;
  faceMsg(t('RUNNING…'));
  try {
    const w = await inferFaceWitness(source, fromPhoto && chosenFace != null ? { faceIndex: chosenFace } : {});
    stopCamera();
    wipeStill();
    clearFaceChoice();
    $('#face-photo').parentElement.hidden = false;
    setFaceState('DONE', '');
    $('#face-frame').textContent = t(fromPhoto ? 'PHOTO // WHAT THE MACHINE SAYS' : 'LIVE // WHAT THE MACHINE SAYS ABOUT THIS FRAME');
    renderFaceResult(w);
    faceMsg(`${t('DONE')} // ${w.backend.toUpperCase()} // ${w.modelVersion.toUpperCase()}`);
  } catch (e) {
    if (e instanceof FaceRefusal) faceMsg(t(e.message).toUpperCase(), true);
    else faceError(e, 'ERROR: ');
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
const myAge = () => { const v = parseInt($('#my-age').value, 10); return v >= 1 && v <= 110 ? v : null; };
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
  // The model was trained on annotators guessing ages from photos, so what it predicts is
  // how old a stranger reads you as, not how old you are. The wording says so.
  $('#age-big').innerHTML = `${esc(t('LOOKS ABOUT'))} ${age.expected} ${esc(t('years'))}`
    + `<small>${esc(t('MOST LIKELY'))} ${age.bin} · ${Math.round(age.binProb * 100)}%</small>`;
  $('#age-hist').innerHTML = ageHist(age, mine);
  $('#age-range').textContent = `${t('80% of its confidence falls between')} ${range}. ${t('In the lab its typical error was about')} ${lang === 'es' ? String(age.maeYears).replace('.', ',') : age.maeYears} ${t('years against what the annotators guessed, the same for every group.')}`;
  if (mine == null) {
    $('#age-verdict').textContent = t('Type your age above to score this reading.');
  } else {
    const off = Math.abs(mine - age.expected);
    const inside = mine >= age.range[0] && (age.range[1] == null || mine <= age.range[1]);
    // not "off by": asked how old you look, a gap is the answer rather than a mistake
    const gap = off === 0
      ? esc(t('reads your age exactly'))
      : `${esc(t('reads you'))} <b>${off} ${esc(t(off === 1 ? 'year' : 'years'))}</b> `
        + `${esc(t(mine > age.expected ? 'younger than you are' : 'older than you are'))}`;
    // Spanish drops the subject pronoun, so 'It' translates to nothing
    $('#age-verdict').innerHTML = `${esc(t('Your age'))}: ${mine}. ${`${t('It')} ${gap}`.trim()}, `
      + `${esc(t(inside ? 'inside its 80% range.' : 'outside its 80% range.'))}`;
  }
}

/**
 * Show a face-module failure. A graphics failure is shown as the sentence it is, because
 * shouting "ERROR: CANNOT READ PROPERTIES OF UNDEFINED (READING 'ACTIVETEXTURE')" at a
 * reader tells them nothing they can act on.
 */
// A photo can hold several faces. The reader picks one; nothing is read until they do.
// The camera still takes one face only: in a live frame there is no way to know whose the
// others are, and this page asks for your own face.
let chosenFace = null;

function clearFaceChoice() {
  chosenFace = null;
  paintFaceChoice.last = null;
  const box = $('#vf-faces');
  box.hidden = true;
  box.innerHTML = '';
}

/** Where the photo actually sits inside the viewfinder: it is shown whole, so letterboxed. */
function stillRect(canvas) {
  const view = $('#vf');
  const vw = view.clientWidth;
  const vh = view.clientHeight;
  const scale = Math.min(vw / canvas.width, vh / canvas.height);
  const w = canvas.width * scale;
  const h = canvas.height * scale;
  return { left: (vw - w) / 2, top: (vh - h) / 2, scale };
}

function paintFaceChoice(boxes, canvas) {
  const holder = $('#vf-faces');
  const { left, top, scale } = stillRect(canvas);
  holder.innerHTML = boxes.map((_, i) =>
    `<button type="button" class="vf-face${i === chosenFace ? ' on' : ''}" data-i="${i}"
      aria-pressed="${i === chosenFace}"><span>${i + 1}</span></button>`).join('');
  // the CSP blocks inline style attributes, so the geometry goes on through the CSSOM
  holder.querySelectorAll('.vf-face').forEach((el, i) => {
    const b = boxes[i];
    // padded per axis, so a tall landmark box does not become a very wide button
    const padX = b.w * 0.14;
    const padY = b.h * 0.14;
    el.style.left = `${left + (b.x - padX) * scale}px`;
    el.style.top = `${top + (b.y - padY) * scale}px`;
    el.style.width = `${(b.w + padX * 2) * scale}px`;
    el.style.height = `${(b.h + padY * 2) * scale}px`;
    el.addEventListener('click', () => {
      chosenFace = i;
      paintFaceChoice(boxes, canvas);
      $('#face-run').disabled = false;
      faceMsg(`${t('FACE')} ${chosenFace + 1} ${t('CHOSEN. RUN THE MACHINE, THEN THIS COPY IS WIPED.')}`);
    });
  });
  holder.hidden = false;
  // the boxes are in pixels, so they follow the viewfinder when it changes size
  if (!paintFaceChoice.watching) {
    paintFaceChoice.watching = new ResizeObserver(() => {
      if (!holder.hidden && paintFaceChoice.last) paintFaceChoice(...paintFaceChoice.last);
    });
    paintFaceChoice.watching.observe($('#vf'));
  }
  paintFaceChoice.last = [boxes, canvas];
}

/** After a photo loads: one face runs straight away, several ask which. */
async function offerFaceChoice(canvas) {
  clearFaceChoice();
  let boxes = [];
  try { boxes = await detectFaces(canvas); } catch { boxes = []; }
  if (boxes.length <= 1) {
    chosenFace = boxes.length === 1 ? 0 : null;
    $('#face-run').disabled = false;
    faceMsg(t(boxes.length === 1
      ? 'PHOTO READY. RUN THE MACHINE, THEN THIS COPY IS WIPED.'
      : 'NO FACE FOUND IN THAT PHOTO. TRY ANOTHER, IN GOOD LIGHT.'), boxes.length === 0);
    return;
  }
  paintFaceChoice(boxes, canvas);
  $('#face-run').disabled = true;
  faceMsg(`${boxes.length} ${t('FACES IN THIS PHOTO. CHOOSE THE ONE THAT IS YOURS: THIS PAGE IS FOR YOUR OWN FACE.')}`, true);
}

function faceError(err, prefixKey) {
  if (looksLikeGraphicsFailure(err) || String(err && err.message) === UNSUPPORTED_REASONS.NO_WEBGL) {
    faceMsg(t(UNSUPPORTED_REASONS.NO_WEBGL), true);
    return;
  }
  faceMsg(`${t(prefixKey)}${String((err && err.message) || err).toUpperCase()}`, true);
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
let dnaSource = 'vendor'; // 'vendor' summary, or 'raw' file computed in the browser
// null until a raw file is read; false when the panel cannot tell the European groups apart.
let rawEuropeSplit = null;
// the last raw-file result, so a language switch can redraw it without re-reading the file
let lastRaw = null;
let mapMode = 'dna';
let lastFace = null; // the step-1 result, in memory only
let rawWorker = null;
let rawPanel = null;
const pctFmt = (v) => (lang === 'es' ? String(+v.toFixed(1)).replace('.', ',') : String(+v.toFixed(1)));

function regionOptions(selected) {
  const opts = DISPLAY.map((c) => `<option value="${c}"${c === selected ? ' selected' : ''}>${esc(t(DISPLAY_LABELS[c]))}</option>`);
  return `<option value=""${selected ? '' : ' selected'}>${esc(t('— not recognised —'))}</option>${opts.join('')}`;
}

function renderRows() { renderRowsHtml(); paintDots(); }
// Say what the file looked like when nothing in it could be read. Uses counts only
// (web/src/dna/raw/parse.js), never the file's contents.
function explainUnreadable(shape) {
  const lines = shape ? shape.lines : 0;
  if (!lines) return t('THAT FILE HAS NO DATA LINES TO READ.');
  if (shape.vcf) {
    return `${t('THIS VCF HAS NO MARKER THIS COARSE TREE CARRIES. A BIG Y VCF USUALLY DOES: CHECK IT IS THE VARIANT FILE, NOT A REGIONS OR COVERAGE FILE.')} ${t('LINES READ')}: ${lines}.`;
  }
  if (shape.str > 20 && shape.classicSnp < 5) {
    return `${t('THIS LOOKS LIKE A Y-STR RESULT (DYS MARKERS, REPEAT COUNTS). A HAPLOGROUP NEEDS SNP RESULTS, NOT STRS. IN FAMILYTREEDNA, EXPORT FROM HAPLOTREE & SNPS, NOT FROM THE Y-STR PAGE.')} ${t('LINES READ')}: ${lines}.`;
  }
  if (shape.modernSnp > 10 && shape.classicSnp < 5) {
    return `${t('YOUR FILE NAMES SNPS IN THE MODERN STYLE (BY, FGC, FT...). THIS COARSE TREE ONLY CARRIES THE CLASSIC NAMES SUCH AS M269, SO NOTHING MATCHED. IT NEEDS THE OLDER NAMES, A CHROMOSOME AND POSITION COLUMN, OR RSIDS.')} ${t('LINES READ')}: ${lines}.`;
  }
  return `${t('NO AUTOSOMAL PANEL SNPS, AND NO COARSE HAPLOGROUP MARKER MATCHED. A Y-ONLY LIST CAN USE SNP NAMES SUCH AS M269. THE REGION MAP NEEDS THE FULL CHIP RAW DATA.')} `
    + `${t('LINES READ')}: ${lines}. ${t('OF THOSE, WITH AN RSID')}: ${shape.rsids}. ${t('ON THE Y')}: ${shape.yPos}. ${t('ON THE MTDNA')}: ${shape.mtPos}.`;
}

function renderRowsHtml() {
  const pctHead = dnaSource === 'raw' ? t('MID') : '%';
  // A raw-file row is our own estimate, not a label the reader typed, so its region is not
  // editable: relabelling it would make the map claim something the genotypes never said.
  $('#dna-rows').innerHTML = `<tr><th>${t(dnaSource === 'raw' ? 'COMPUTED FROM YOUR RAW FILE' : 'YOUR REPORT')}</th><th class="num">${pctHead}</th><th>${t('GROUPED AS')}</th><th class="num">${t('USE')}</th></tr>`
    + dnaRows.map((r, i) => `<tr class="${r.include ? '' : 'off'}${r.code ? '' : ' unk'}">
        <td>${r.code ? `<i class="reg-dot" data-c="${regionColor(r.code)}"></i>` : ''}${esc(r.label)}${r.auto === 'parent' ? ` <span class="acc">${esc(t('(groups other lines)'))}</span>` : ''}${r.auto === 'conflict' || r.conflict ? ` <span class="acc">${esc(t('(contradicts another line)'))}</span>` : ''}</td>
        <td class="num">${r.approx ? '&lt;1' : pctFmt(r.pct)}</td>
        <td>${r.source === 'raw'
          ? `<span class="fixed-reg">${esc(t(r.code === 'EUR' ? 'European, not split with confidence' : DISPLAY_LABELS[r.code] || r.code))}</span>`
          : `<select data-i="${i}" aria-label="${esc(t('Region for'))} ${esc(r.label)}">${regionOptions(r.code)}</select>`}</td>
        <td class="num"><input type="checkbox" data-i="${i}" ${r.include ? 'checked' : ''} aria-label="${esc(t('Use this line'))}"></td>
      </tr>`).join('');
}

const mapZoom = initMapZoom($('#map-world'), {
  onChange: (z) => { $('#map-zoom-read').textContent = `ZOOM ${z.toFixed(1).replace('.', lang === 'es' ? ',' : '.')}×`; },
});
$('#map-zin').addEventListener('click', () => mapZoom.zoomIn());
$('#map-zout').addEventListener('click', () => mapZoom.zoomOut());
document.querySelectorAll('.map-btn[data-view]').forEach((b) => b.addEventListener('click', () => mapZoom.show(b.dataset.view)));

// Colour dots get their colour through the CSSOM: the CSP blocks inline style="" attributes.
function paintDots() {
  document.querySelectorAll('.reg-dot[data-c]').forEach((el) => { el.style.background = el.dataset.c; });
}

function refreshMap() {
  if (!dnaRows.length) return;
  const { sums, total } = aggregate(dnaRows);
  const faceOk = Boolean(lastFace);
  const useFace = mapMode === 'face' && faceOk;
  const values = useFace ? lastFace.point : sums;
  const mapKind = useFace ? 'face' : dnaSource === 'raw' ? 'raw' : 'dna';
  const { svg } = renderMap(values, mapKind);
  $('#map-world').innerHTML = svg;
  mapZoom.apply();
  $('#map-legend').innerHTML = '';
  $('#map-totals').innerHTML = totals(values, mapKind);
  const mapTitle = $('#dna-map-wrap .panel-h span');
  if (mapTitle) mapTitle.textContent = t(dnaSource === 'raw' && !useFace ? 'MAP // COMPUTED FROM YOUR RAW FILE' : useFace ? 'MAP // WHAT THE FACE SAID' : 'MAP // YOUR DNA SUMMARY BY BROAD REGION');
  paintDots();
  // 'EUR' is painted as one European block in raw mode, so it is not also a chip.
  const chipKeys = useFace ? [] : [...NOT_A_PLACE, 'UNK'].filter((kk) => !(kk === 'EUR' && dnaSource === 'raw'));
  const chips = chipKeys.filter((k) => sums[k] > 0)
    .map((k) => `<span class="chip"><b>${pctFmt(sums[k])}%</b> ${esc(t(k === 'UNK' ? 'Not recognised: pick a region below' : DISPLAY_LABELS[k]))}</span>`);
  $('#map-chips').innerHTML = chips.length ? `<span class="lbl">${t('NOT A PLACE ON THE MAP')}</span>${chips.join('')}` : '';
  $('#map-note').textContent = useFace
    ? t('What the machine said about your face in step 1. It lights Europe as one block: a face cannot split it.')
    : mapMode === 'face'
      ? t('Run the machine in step 1 to see what the face says.')
      : dnaSource === 'raw'
        ? (rawEuropeSplit === false
          ? t('Computed from your raw file in this browser. Europe is shown as one block: on this panel, putting all of it in the south or all of it in the northwest explains your genotypes about equally well, so naming one would be a guess. A region is kept only when the genotypes fit worse without it. The number is the middle of an 80% bootstrap interval, not a vendor percentage.')
          : t('Computed from your raw file in this browser. Europe is three broad groups, northwest, south and east, not countries. A region is kept only when the genotypes fit worse without it. The number is the middle of an 80% bootstrap interval, not a vendor percentage.'))
        : [`${t('Total of the lines in use')}: ${pctFmt(total)}%.`,
        Math.abs(total - 100) > 2 ? t(total > 102 ? 'Over 100%: are these screenshots from two different tests? Map one report at a time.' : 'It should be close to 100%: check the lines below.') : '',
        dnaRows.duplicates ? `${t('Repeated lines counted once (overlapping screenshots)')}: ${dnaRows.duplicates}.` : '',
        dnaRows.some((r) => r.auto === 'conflict') ? t('Some lines appear twice with different numbers: the first is used, the other is unticked. Choose which one is right.') : '',
      ].filter(Boolean).join(' ');
  $('#map-note').classList.toggle('acc', !useFace && Math.abs(total - 100) > 2);
  $('#dna-state').textContent = t('MAPPED');
}

// Benign traits: the other half of the thesis. DNA predicts these well; a face predicts
// ancestry badly. Shown as text, with the confidence the sources support, never as a verdict.
function renderTraits(calls) {
  const box = $('#raw-traits');
  if (!box) return;
  const spec = rawPanel && rawPanel.traits;
  const read = (calls || []).filter((c) => c.state === 'read');
  if (!spec || !read.length) { box.hidden = true; box.innerHTML = ''; return; }
  const byId = new Map(spec.traits.map((x) => [x.id, x]));
  const rows = read.map((c) => {
    const x = byId.get(c.id) || {};
    const blind = /carries no information|says nothing about|^Uninformative$/i.test(c.result);
    const conf = blind ? '—' : t(c.confidence === 'high' ? 'STRONG' : c.confidence === 'moderate' ? 'MODERATE' : 'WEAK');
    // say when the reading came from a neighbour, or from a variant of another population
    const tags = [
      c.indirect ? `<span class="tr-tag">${esc(t('READ INDIRECTLY'))}</span>` : '',
      c.population && c.role === 'alternate' ? `<span class="tr-tag">${esc(t(c.population))}</span>` : '',
    ].filter(Boolean).join(' ');
    // the first sentence of the note: for the facial traits that is the line saying this
    // does not let anyone reconstruct a face, which has to travel with the number
    const full = x.note ? t(x.note) : '';
    let lead = full ? (full.match(/^.*?\.(?=\s|$)/) || [full])[0] : '';
    if (lead.length > 220) lead = `${lead.slice(0, 200).replace(/[\s,;:]+\S*$/, '')}…`;
    return `<tr class="tr-${esc(c.confidence)}">
      <td>${esc(t(x.name || c.id))}</td>
      <td class="num"><code>${esc(c.genotype)}</code></td>
      <td>${esc(t(c.result))}${tags ? `<br>${tags}` : ''}${lead ? `<p class="tr-note" title="${esc(full)}">${esc(lead)}</p>` : ''}</td>
      <td class="num"><span class="tr-conf">${esc(conf)}</span></td>
    </tr>`;
  }).join('');
  const missing = (calls || []).length - read.length;
  box.hidden = false;
  box.innerHTML = `<p class="lbl">${esc(t('TRAITS // WHAT YOUR DNA DOES PREDICT WELL'))}</p>`
    + `<table class="tr-table"><tr><th>${esc(t('TRAIT'))}</th><th class="num">${esc(t('YOURS'))}</th>`
    + `<th>${esc(t('WHAT IT PREDICTS'))}</th><th class="num">${esc(t('EVIDENCE'))}</th></tr>${rows}</table>`
    + `<p class="note">${esc(t(spec.caveat))}`
    + (missing ? ` ${esc(t('NOT IN THIS FILE'))}: ${missing}.` : '')
    + (read.some((c) => c.flipped) ? ` ${esc(t('SOME MARKERS WERE READ ON THE OPPOSITE STRAND AND FLIPPED BACK.'))}` : '')
    + `</p>`;
}

// --- "distance to": the proximity table, with what it hides put back in ---------------
//
// Design rule, and the reason this exhibit exists at all: THE BAND IS THE FIGURE. Cohorts
// the genotypes cannot separate are drawn the same size, in alphabetical order, with no
// first place. A ranked list with a highlighted winner is the thing this page is arguing
// against; see src/dna/raw/cohorts.js and reports/distance_table.md.
function renderNearest(near) {
  const box = $('#raw-nearest');
  const body = $('#near-body');
  const state = $('#near-state');
  if (!box || !body) return;
  if (!near || !near.ok) {
    box.hidden = true;
    body.innerHTML = '';
    if (state) state.textContent = t('EMPTY');
    return;
  }
  const band = near.rows.filter((r) => r.tied).slice().sort((a, b) => a.id.localeCompare(b.id));
  const rest = near.rows.filter((r) => !r.tied);
  const far = rest.length ? rest[rest.length - 1].gap : 1;
  const holders = near.rows.filter((r) => r.hold > 0.01).sort((a, b) => b.hold - a.hold).slice(0, 3);
  const pct = (x) => `${Math.round(x * 100)}%`;

  const head = band.length === 1
    ? `<p class="near-big acc">${esc(t('ONE COHORT, AND NOTHING ELSE CLOSE'))}</p>
       <p class="near-warn">${esc(t('THIS IS THE ANSWER THE APPS PRINT. MEASURED ON 2,504 PEOPLE IT IS THE WRONG COHORT 15% OF THE TIME, AND 39% OF THE TIME FOR PEOPLE OF MIXED ANCESTRY, WHICH IS WHEN IT LOOKS MOST CERTAIN.'))}</p>`
    : `<p class="near-big">${band.length} ${esc(t('COHORTS TIED'))}</p>
       <p class="near-warn">${esc(t('THE GENOTYPES DO NOT SEPARATE THESE, SO A LIST THAT PUT ONE FIRST WOULD BE INVENTING THE ORDER. THEY ARE THE REFERENCE GROUPS WHOSE FREQUENCIES FIT YOUR MARKERS EQUALLY WELL, WHICH IS NOT THE SAME THING AS WHERE YOUR FAMILY IS FROM.'))}</p>`;

  const chips = band.map((r) => `<li class="near-chip">
      <b>${esc(r.id)}</b>
      <span class="near-name">${esc(t(r.label))}</span>
      <span class="near-hold">${esc(t('FIRST IN'))} ${pct(r.hold)} ${esc(t('OF RESAMPLES'))}</span>
    </li>`).join('');

  const rows = rest.map((r) => `<tr>
      <td><b>${esc(r.id)}</b> ${esc(t(r.label))}</td>
      <td class="num"><i class="near-bar"><i data-pct="${(Math.min(1, r.gap / far) * 100).toFixed(1)}"></i></i>${Math.round(r.gap)}</td>
    </tr>`).join('');

  if (state) state.textContent = band.length === 1 ? t('ONE NAMED') : `${band.length} ${t('TIED')}`;
  box.hidden = false;
  body.innerHTML = `${head}
    <ul class="near-band">${chips}</ul>
    <p class="note">${esc(t('Alphabetical. Inside the band there is no first place.'))}
      ${holders.length > 1 ? `${esc(t('Resampling the markers, the leader changes:'))} ${holders.map((r) => `${esc(r.id)} ${pct(r.hold)}`).join(', ')}.` : ''}</p>
    <table class="near-rest"><tr><th>${esc(t('FURTHER AWAY'))}</th><th class="num">${esc(t('EVIDENCE AGAINST, IN NATS'))}</th></tr>${rows}</table>
    <p class="note">${esc(t('MARKERS USED'))}: ${near.used}/${near.size}. ${esc(t('A COHORT IS A GROUP OF PEOPLE RECRUITED TOGETHER, LIKE "GUJARATI INDIAN IN HOUSTON": IT IS NOT A PLACE OF ORIGIN, AND DISTANCE TO IT IS NOT ANCESTRY. ON 2,504 PEOPLE THIS TABLE NAMES A SINGLE COHORT FOR ONLY A THIRD OF THEM, AND NEARLY EVERY MISTAKE IT MAKES STAYS INSIDE THE RIGHT CONTINENTAL GROUP. REFERENCE: 1000 GENOMES PHASE 3, AGGREGATE FREQUENCIES.'))}</p>`;
  body.querySelectorAll('.near-bar [data-pct]').forEach((el) => { el.style.width = `${el.dataset.pct}%`; });
}

// A flag is a visual aid for finding the country, not a verdict: these lineages are
// thousands of years older than any modern country. The caveat below the list says so.
const flagOf = (iso2) => (/^[A-Z]{2}$/.test(iso2)
  ? String.fromCodePoint(...[...iso2].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65))
  : '');

// Keyed by language: caching one formatter and keeping it left country names in the old
// language after a switch, so the page read "Reino Unido (Wales)".
const regionNames = new Map();
/** Country names come from the browser in the page language, so they need no dictionary. */
function countryName(iso2, fallback) {
  try {
    const key = lang === 'es' ? 'es' : 'en';
    if (!regionNames.has(key)) regionNames.set(key, new Intl.DisplayNames([key], { type: 'region' }));
    return regionNames.get(key).of(iso2) || fallback;
  } catch { return fallback; }
}

/** "Spain (regional samples)" -> the qualifier only, which is what needs translating. */
const qualifierOf = (place) => (place.match(/\(([^)]*)\)$/) || [])[1] || '';

// Ten labels (N, C, D, R, I, F, H, K, J, T) exist on BOTH the paternal and the maternal
// tree and mean different things, so the line is part of the key. Matching on the id alone
// shows the wrong lineage's history.
// Never show a reader prose in a language they did not ask for: if a sentence has no
// translation yet, it is left out rather than shown in English. Numbers, flags and country
// names are language-neutral (the browser localises the names), so those still show.
const translated = (s) => lang === 'en' || t(s) !== s;

function haploDetail(id, line) {
  const info = rawPanel && rawPanel.haploInfo;
  const row = info && info.haplogroups.find((x) => x.id === id && x.line === line);
  if (!row) return '';
  const age = row.age && row.age.yearsAgo
    ? `<p class="hap-age">${esc(t('BRANCH AGE'))} ${esc(t('about'))} ${Number(row.age.yearsAgo).toLocaleString(lang)} ${esc(t('years'))}`
      + (row.age.range ? ` <span class="dim">(${row.age.range.map((n) => Number(n).toLocaleString(lang)).join('–')})</span>` : '')
      + `</p>`
    : '';
  const places = (row.frequent || []).map((f) => {
    const q = qualifierOf(f.place);
    return `<span class="hap-place"><span class="hap-flag">${flagOf(f.iso2)}</span>`
      + `${esc(countryName(f.iso2, f.place))}`
      + (q && translated(q) ? ` <span class="dim">(${esc(t(q))})</span>` : '')
      + ` <b>${f.pct.join('–')}%</b></span>`;
  }).join('');
  const sum = translated(row.summary) ? `<p class="hap-sum">${esc(t(row.summary))}</p>` : '';
  const note = row.note && translated(row.note) ? `<p class="note">${esc(t(row.note))}</p>` : '';
  if (!sum && !age && !places) return '';
  return `<div class="hap-detail">${sum}${age}`
    + (places ? `<p class="lbl">${esc(t('WHERE IT IS FREQUENT TODAY'))}</p><div class="hap-places">${places}</div>` : '')
    + note + `</div>`;
}

function renderHaplo(h) {
  const box = $('#raw-haplo');
  if (!box) return;
  if (!h) { box.hidden = true; box.innerHTML = ''; return; }
  // "not in this file" is two different situations, and the reader deserves to know which:
  // the file has no rows for that chromosome at all, or it has them and none is a marker
  // this coarse tree carries. Counts come from parse.js fileShape, so nothing leaves the page.
  const shape = lastRaw && lastRaw.shape;
  const rowsFor = (which) => (shape ? (which === 'y' ? shape.yPos : shape.mtPos) : 0);
  const row = (title, res, which) => {
    if (!res || res.reason === 'NOT IN THIS FILE') {
      const had = rowsFor(which);
      const why = had
        ? `${t('NO MARKER THIS TREE CARRIES')} <span class="dim">(${had.toLocaleString(lang)} ${t('rows read')})</span>`
        // no Y at all is the ordinary case for about half of humanity, and saying only
        // "not in this file" leaves the reader to work out why
        : which === 'y' && shape
          ? `${esc(t('NO Y CHROMOSOME IN THIS FILE'))} <span class="dim">${esc(t('The paternal line is read from a father\'s or a brother\'s file.'))}</span>`
          : esc(t('NOT IN THIS FILE'));
      return `<p class="hap-line"><span class="lbl">${esc(t(title))}</span> ${why}</p>`;
    }
    if (!res.haplogroup) {
      return `<p class="hap-line"><span class="lbl">${esc(t(title))}</span> ${esc(t(res.reason || 'NO DERIVED MARKER ON THIS TREE'))}</p>`;
    }
    const flag = res.conflict ? ` <span class="acc">${esc(t('CONFLICTING MARKERS'))}</span>` : '';
    const marker = res.marker ? ` <span class="dim">${esc(res.marker)}</span>` : '';
    return `<p class="hap-line"><span class="lbl">${esc(t(title))}</span> <b>${esc(res.haplogroup)}</b>${marker}${flag}</p>`
      + haploDetail(res.haplogroup, which);
  };
  const info = rawPanel && rawPanel.haploInfo;
  box.hidden = false;
  box.innerHTML = `${row('PATERNAL LINE (Y)', h.y, 'y')}${row('MATERNAL LINE (mtDNA)', h.mt, 'mt')}`
    + `<p class="note">${esc(t('Coarse haplogroup from the markers in this file. A chip does not reach a terminal branch. Nothing was stored or sent.'))}`
    + (info && translated(info.caveat) ? ` ${esc(t(info.caveat))}` : '')
    + `</p>`;
}
function stopRawWorker() {
  if (rawWorker) { rawWorker.terminate(); rawWorker = null; }
}
function discardRawFile() {
  stopRawWorker();
  const input = $('#raw-file');
  if (input) input.value = '';
  $('#raw-msg').textContent = '';
  $('#raw-discard').hidden = true;
  renderHaplo(null);
  renderTraits(null);
  renderNearest(null);
  lastRaw = null;
}
const rawLabel = Object.fromEntries(REGIONS.map((r) => [r.id, r.label]));
async function loadRawPanel() {
  if (rawPanel) return rawPanel;
  const [panelRes, treeRes, traitRes, haploRes, cohortRes] = await Promise.all([
    fetch(new URL('./dna/raw/panel.json', import.meta.url)),
    fetch(new URL('./dna/raw/haplotree.json', import.meta.url)),
    fetch(new URL('./dna/raw/traits.json', import.meta.url)),
    fetch(new URL('./dna/raw/haplo-info.json', import.meta.url)),
    fetch(new URL('./dna/raw/cohorts.json', import.meta.url)),
  ]);
  if (!panelRes.ok || !treeRes.ok) throw new Error('PANEL MISSING');
  rawPanel = {
    panel: await panelRes.json(),
    tree: await treeRes.json(),
    // optional: a missing traits file must not stop the ancestry reading
    traits: traitRes.ok ? await traitRes.json() : null,
    haploInfo: haploRes.ok ? await haploRes.json() : null,
    // optional: without it the page simply does not draw the proximity exhibit
    cohorts: cohortRes.ok ? await cohortRes.json() : null,
  };
  return rawPanel;
}
// --- keeping a reading in this browser (off by default, see src/store.js) ------------
/** The step 2 status line. The file handler has its own local copy while it is working. */
function rawMsg(text, alert = false) {
  const el = $('#raw-msg');
  el.textContent = text;
  el.classList.toggle('acc', alert);
}

function refreshStorageState() {
  const kept = store.hasSaved();
  $('#st-storage').textContent = t(kept ? 'LOCAL' : 'NONE');
  $('#st-storage').classList.toggle('acc', kept);
  $('#raw-forget').hidden = !kept;
  $('#raw-save').hidden = !lastRaw || kept;
}

$('#raw-save').addEventListener('click', () => {
  if (!lastRaw) return;
  const ok = store.save({
    rows: dnaRows.map((r) => ({ label: r.label, pct: r.pct, code: r.code, include: r.include, source: r.source })),
    haplogroups: lastRaw.haplogroups,
    traits: lastRaw.traits,
    nearest: lastRaw.nearest,
    shape: lastRaw.shape,
    europeSplit: lastRaw.europeSplit,
  });
  rawMsg(ok
    ? t('KEPT IN THIS BROWSER. IT IS NOT UPLOADED, BUT ANYONE WHO CAN OPEN THIS BROWSER CAN READ IT. THE FILE ITSELF WAS NOT KEPT.')
    : t('THIS BROWSER WOULD NOT STORE IT (PRIVATE MODE, OR NO ROOM).'), !ok);
  refreshStorageState();
});

$('#raw-forget').addEventListener('click', () => {
  store.clear();
  refreshStorageState();
  rawMsg(t('DELETED FROM THIS BROWSER.'));
});

/** Put a kept reading back on screen at startup. The file is gone; only the reading was kept. */
async function restoreSaved() {
  const saved = store.readSaved();
  refreshStorageState();
  if (!saved || !saved.rows || !saved.rows.length) return;
  // the trait table and the haplogroup histories live in the panel files, which are only
  // fetched when a file is read; a kept reading needs them too
  try { await loadRawPanel(); } catch { /* the rows and the map still work without them */ }
  dnaSource = 'raw';
  rawEuropeSplit = saved.europeSplit !== false;
  dnaRows = saved.rows.map((r) => ({ ...r }));
  dnaRows.duplicates = 0;
  lastRaw = { haplogroups: saved.haplogroups, traits: saved.traits, nearest: saved.nearest, shape: saved.shape, europeSplit: saved.europeSplit };
  renderRows();
  $('#dna-map-wrap').hidden = false;
  refreshMap();
  renderHaplo(saved.haplogroups);
  renderTraits(saved.traits);
  renderNearest(saved.nearest);
  $('#dna-state').textContent = t('KEPT');
  rawMsg(`${t('A READING KEPT IN THIS BROWSER, PUT BACK ON SCREEN.')} ${t('THE FILE WAS NOT KEPT: LOAD IT AGAIN TO RECOMPUTE.')}`);
  refreshStorageState();
}

$('#raw-discard').addEventListener('click', () => {
  const wasRaw = dnaSource === 'raw';
  discardRawFile();
  if (wasRaw) {
    dnaRows = [];
    dnaSource = 'vendor';
    ['#dna-rows', '#map-world', '#map-legend', '#map-totals', '#map-chips'].forEach((s) => { $(s).innerHTML = ''; });
    $('#dna-map-wrap').hidden = true;
    $('#dna-state').textContent = t('EMPTY');
  }
  $('#raw-msg').textContent = t('FILE DISCARDED. THE FILE IS GONE FROM THIS PAGE.');
  refreshStorageState();
});
$('#raw-file').addEventListener('change', async (e) => {
  const file = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!file) return;
  const msg = $('#raw-msg');
  const setMsg = (text, alert = false) => { msg.textContent = text; msg.classList.toggle('acc', alert); };
  stopRawWorker();
  $('#dna-state').textContent = t('READING');
  setMsg(t('READING THE FILE IN THIS BROWSER…'));
  try {
    const { panel, tree, traits, cohorts } = await loadRawPanel();
    const buffer = await file.arrayBuffer();
    rawWorker = new Worker(new URL('./dna/raw/worker.js', import.meta.url), { type: 'module' });
    const result = await new Promise((resolve, reject) => {
      rawWorker.onmessage = (ev) => resolve(ev.data);
      rawWorker.onerror = () => reject(new Error('WORKER FAILED'));
      rawWorker.postMessage({ buffer, name: file.name, panel, tree, traits, cohorts, seed: 0xc0ffee }, [buffer]);
    });
    stopRawWorker();
    const haploHit = result.haplogroups && (result.haplogroups.y?.haplogroup || result.haplogroups.mt?.haplogroup);
    if (!result.ok) {
      if (haploHit) {
        lastRaw = result;
        renderHaplo(result.haplogroups);
        renderTraits(result.traits);
        renderNearest(result.nearest);
        refreshStorageState();
        setMsg(t('NO REGION PERCENTAGES FROM THIS FILE: IT DOES NOT CARRY THE AUTOSOMAL PANEL. THE HAPLOGROUP ABOVE IS THE COARSE CALL FROM THE MARKERS IT DOES HAVE. THE MAP NEEDS THE FULL CHIP RAW DATA.'));
        $('#dna-state').textContent = t('HAPLOGROUP ONLY');
        $('#raw-discard').hidden = false;
        return;
      }
      setMsg(result.reason === 'TOO FEW PANEL SNPS'
        ? explainUnreadable(result.shape)
        : t(result.reason || 'COULD NOT READ THE FILE.'), true);
      $('#dna-state').textContent = t('EMPTY');
      return;
    }
    dnaSource = 'raw';
    rawEuropeSplit = result.europeSplit !== false;
    dnaRows = result.intervals
      .filter((r) => r.pct > 0 || r.hi > 0)
      .map((r) => ({
        label: `${t(r.id === 'EUR' ? 'European, not split with confidence' : DISPLAY_LABELS[r.id] || rawLabel[r.id] || r.id)} ${r.lo}–${r.hi}%`,
        pct: r.pct,
        code: r.id,
        include: true,
        source: 'raw',
      }));
    dnaRows.duplicates = 0;
    const order = new Map(DISPLAY.map((id, i) => [id, i]));
    dnaRows.sort((a, b) => (order.get(a.code) ?? 99) - (order.get(b.code) ?? 99));
    renderRows();
    $('#dna-map-wrap').hidden = false;
    refreshMap();
    const bits = [
      `${t('COMPUTED FROM YOUR RAW FILE')}.`,
      `${t('PANEL SNPS USED')}: ${result.overlap}/${result.panelSize}.`,
      result.overlap < 40 ? t('FEW PANEL SNPS: THE INTERVAL IS WIDE.') : '',
      result.strandFlips ? `${t('STRAND FLIPS')}: ${result.strandFlips}.` : '',
      result.mismatches ? `${t('ALLELES THAT DID NOT MATCH THE PANEL')}: ${result.mismatches}.` : '',
      t('NOT A VENDOR PERCENTAGE. A REGION STAYS ONLY IF THE GENOTYPES NEED IT. EUROPE IS ONE BLOCK. HAPLOGROUPS ARE COARSE.'),
      (result.suppressed || []).length
        ? `${t('TESTED AND REJECTED, THE GENOTYPES FIT WITHOUT THEM')}: ${(result.suppressed || []).map((s) => t(DISPLAY_LABELS[s.id] || s.id)).join(', ')}. ${t('THEIR PERCENTAGES ARE NOT SHOWN: THEY COME FROM THE FIT THAT WAS REJECTED.')}`
        : '',
    ].filter(Boolean);
    setMsg(bits.join(' '));
    lastRaw = result;
    renderHaplo(result.haplogroups);
    renderTraits(result.traits);
    renderNearest(result.nearest);
    $('#raw-discard').hidden = false;
    refreshStorageState();
    $('#dna-state').textContent = t('RAW FILE');
    $('#dna-map-wrap').scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
  } catch (err) {
    stopRawWorker();
    setMsg(`${t('COULD NOT READ THE FILE: ')}${String(err && err.message || err).toUpperCase()}`, true);
    $('#dna-state').textContent = t('EMPTY');
  }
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
// Switching is in place now: no reload, so nothing is lost and nothing has to be asked.
// The page blurs out, swaps language underneath, and types itself back in.
langBtn.addEventListener('click', () => {
  if (langBtn.disabled) return;
  const erase = !reducedMotion();
  const run = () => {
    const next = switchLang();
    langBtn.textContent = next === 'es' ? 'ES' : 'EN';
    document.body.classList.remove('lang-erase');
    if (erase) typewriter(document.body, { again: true, msPerChar: 6, maxBlockMs: 420, staggerMs: 12, maxDelayMs: 260 });
    langBtn.disabled = false;
  };
  if (!erase) { run(); return; }
  langBtn.disabled = true;
  document.body.classList.add('lang-erase');
  setTimeout(run, 220);
});

// Anything rendered from a result has to come back in the new language.
onLangChange(() => {
  if (lastFace) renderFaceResult(lastFace);
  if (dnaRows.length) { renderRows(); refreshMap(); }
  if (lastRaw) { renderHaplo(lastRaw.haplogroups); renderTraits(lastRaw.traits); renderNearest(lastRaw.nearest); }
  refreshStorageState();
});
translateTree(); // after everything above has rendered, before the typing starts
// The first screen types slower and in sequence, like a terminal printing a case file;
// the rest of the page types fast so nobody waits. Off when motion is reduced.
const HERO_PACE = { msPerChar: 26, maxBlockMs: 2600, staggerMs: 420, maxDelayMs: 3200, perBlock: { h1: 60 } };
const motionBtn = $('#motion-toggle');
motionBtn.textContent = motionMode().toUpperCase();
motionBtn.addEventListener('click', () => {
  motionBtn.textContent = cycleMotionMode().toUpperCase();
  typewriter(); // if motion was just enabled, type what hasn't been typed yet
});
restoreSaved(); // a kept reading goes back on screen; it loads its panels on its own
typewriter($('#thesis'), HERO_PACE);
typewriter();
restoreReadingPosition();
