// Face pipeline: live frame -> MediaPipe landmarks -> similarity alignment (lab template)
// -> FairFace ONNX over several jittered crops -> temperature -> broad regions.
//
// Everything runs in this tab. Frames, crops and tensors live in memory only and are
// dropped after each call: no network request carries them, nothing is stored.
// Runtimes (web/vendor) and weights (web/models) are local-only and never published;
// see scripts/vendor_web.sh. All numbers here come from ./config.js, generated from the lab.

import { FACE_CONFIG as C } from './config.js';
import { REGIONS } from '../regions.js';

// Relative to the page, not to this module: published code lives in a versioned folder (v/<sha>/).
const base = (p) => new URL(p, document.baseURI).href;

export class FaceRefusal extends Error {
  /** @param {'NO_FACE'|'MULTIPLE_FACES'|'TOO_FAR'|'TURN_TO_CAMERA'|'TILTED'} code */
  constructor(code, message) { super(message); this.code = code; }
}

/**
 * @typedef {Object} FaceWitness
 * @property {Record<string, [number, number]>} intervals  per region id, percentage points:
 *   min..max of the model's answer across C.jitter crops of the SAME frame. This is model
 *   instability, NOT an interval calibrated against DNA (that needs the Stage 0 cases).
 * @property {Record<string, number>} point   mean across crops, percentage points
 * @property {'model-spread'} intervalKind
 * @property {number} quality      0..1
 * @property {string} modelVersion
 * @property {string} backend      'webgpu' | 'wasm'
 */

// Smallest module using a WebAssembly SIMD instruction (as in wasm-feature-detect). ONNX Runtime
// Web and MediaPipe only ship SIMD builds, so without SIMD neither can run.
const SIMD_PROBE = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10,
  1, 8, 0, 65, 0, 253, 15, 253, 98, 11]);

export const UNSUPPORTED_REASONS = {
  NO_WASM: "This browser has WebAssembly turned off, so the face model can't run here. On an iPhone, Lockdown Mode does this.",
  NO_SIMD: "This browser is too old to run the face model (it lacks WebAssembly SIMD). On an iPhone or iPad, update to iOS 16.4 or later; any browser there uses the same engine. Elsewhere, update the browser.",
  NO_CAMERA_API: "This browser doesn't let websites use the camera.",
  NO_WEBGL: "This browser can't use the graphics acceleration the face detector needs. Turn on hardware acceleration in the browser's settings and reload, or try another browser.",
};

/**
 * The face detector builds a graphics context even on its CPU path, and fails deep inside
 * itself when the browser cannot give it one ("cannot read properties of undefined
 * (reading 'activeTexture')"). Probing first turns that into a sentence a reader can act on.
 */
function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch { return false; }
}

/** A graphics failure from inside the detector, whatever wording the browser used. */
export const looksLikeGraphicsFailure = (err) => /activetexture|webgl|getcontext|gl_|graphics|gpu process/i
  .test(String((err && err.message) || err || ''));

/** Can this browser run the pipeline at all? Checked before offering the camera. */
export function browserSupport() {
  if (typeof WebAssembly !== 'object' || typeof WebAssembly.validate !== 'function') return { ok: false, code: 'NO_WASM' };
  try {
    if (!WebAssembly.validate(SIMD_PROBE)) return { ok: false, code: 'NO_SIMD' };
  } catch {
    return { ok: false, code: 'NO_SIMD' };
  }
  if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') return { ok: false, code: 'NO_CAMERA_API' };
  if (!hasWebGL()) return { ok: false, code: 'NO_WEBGL' };
  return { ok: true, code: '' };
}

/** Are the face module's files present on this host, and can this browser run them? */
export async function checkFacePipeline() {
  const support = browserSupport();
  if (!support.ok) return { available: false, code: support.code, reason: UNSUPPORTED_REASONS[support.code] };
  const need = [C.files.onnx.path, C.files.landmarker.path, 'vendor/ort/ort.webgpu.min.mjs',
    'vendor/mediapipe/vision_bundle.mjs'];
  try {
    const res = await Promise.all(need.map((p) => fetch(base(p), { method: 'HEAD', cache: 'no-store' })));
    const missing = need.filter((_, i) => !res[i].ok);
    return missing.length
      ? { available: false, code: 'NOT_DEPLOYED', reason: 'Face model not deployed on this host.' }
      : { available: true, code: '', reason: '' };
  } catch {
    return { available: false, code: 'NOT_DEPLOYED', reason: 'Face model not deployed on this host.' };
  }
}

let state = null;

async function sha256Hex(buf) {
  const d = await crypto.subtle.digest('SHA-256', buf);
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Load runtimes and models. Call only when faceModuleAllowed() is true. */
export async function initFacePipeline(onProgress = () => {}) {
  if (state) return state;
  onProgress('LOADING RUNTIME');
  const ort = await import(base('vendor/ort/ort.webgpu.min.mjs'));
  ort.env.wasm.wasmPaths = base('vendor/ort/');
  ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;

  onProgress('VERIFYING MODEL');
  const bytes = await (await fetch(base(C.files.onnx.path))).arrayBuffer();
  const digest = await sha256Hex(bytes);
  if (digest !== C.files.onnx.sha256) throw new Error(`Model hash mismatch (${digest.slice(0, 12)}…)`);

  onProgress('LOADING MODEL');
  let session; let backend;
  for (const ep of ('gpu' in navigator ? ['webgpu', 'wasm'] : ['wasm'])) {
    try {
      session = await ort.InferenceSession.create(new Uint8Array(bytes), { executionProviders: [ep] });
      backend = ep;
      break;
    } catch (e) {
      if (ep === 'wasm') throw e;
    }
  }

  onProgress('LOADING FACE DETECTOR');
  const { FaceLandmarker, FilesetResolver } = await import(base('vendor/mediapipe/vision_bundle.mjs'));
  const fileset = await FilesetResolver.forVisionTasks(base('vendor/mediapipe/wasm'));
  let landmarker;
  try {
    landmarker = await FaceLandmarker.createFromOptions(fileset, {
      baseOptions: { modelAssetPath: base(C.files.landmarker.path), delegate: 'CPU' },
      // more than one is allowed so a photo with several faces can be offered as a choice;
      // the page still asks for your own face, and refuses the camera with more than one
      runningMode: 'IMAGE', numFaces: 8,
    });
  } catch (err) {
    // the probe can pass and the real context still fail: a blocked GPU, a lost context
    if (looksLikeGraphicsFailure(err)) throw new Error(UNSUPPORTED_REASONS.NO_WEBGL);
    throw err;
  }
  state = { ort, session, backend, landmarker };
  return state;
}

// --- geometry ----------------------------------------------------------------

const IDX = Object.values(C.align.landmarks);
const TEMPLATE = Object.keys(C.align.landmarks).map((k) => C.align.template[k]);

/** Least-squares similarity (rotation + uniform scale + translation) src -> dst, as [a, b, tx, ty]:
 *  x' = a x - b y + tx,  y' = b x + a y + ty.  Same solution as the lab's umeyama() in 2D. */
export function similarity(src, dst) {
  const n = src.length;
  const ms = src.reduce((m, p) => [m[0] + p[0] / n, m[1] + p[1] / n], [0, 0]);
  const md = dst.reduce((m, p) => [m[0] + p[0] / n, m[1] + p[1] / n], [0, 0]);
  let num_a = 0; let num_b = 0; let den = 0;
  for (let i = 0; i < n; i++) {
    const sx = src[i][0] - ms[0]; const sy = src[i][1] - ms[1];
    const dx = dst[i][0] - md[0]; const dy = dst[i][1] - md[1];
    num_a += sx * dx + sy * dy;
    num_b += sx * dy - sy * dx;
    den += sx * sx + sy * sy;
  }
  const a = num_a / den; const b = num_b / den;
  return [a, b, md[0] - (a * ms[0] - b * ms[1]), md[1] - (b * ms[0] + a * ms[1])];
}

/** Compose a jitter (about the chip centre) after the alignment transform. */
function jittered([a, b, tx, ty], [dx, dy, rotDeg, scale], size) {
  const r = (rotDeg * Math.PI) / 180;
  const ja = scale * Math.cos(r); const jb = scale * Math.sin(r);
  const c = size / 2;
  const jtx = c - (ja * c - jb * c) + dx * size;
  const jty = c - (jb * c + ja * c) + dy * size;
  return [ja * a - jb * b, ja * b + jb * a, ja * tx - jb * ty + jtx, jb * tx + ja * ty + jty];
}

function quality(pts) {
  const [ro, , , lo] = IDX.slice(0, 4).map((i) => pts[i]);
  const iod = Math.hypot(lo[0] - ro[0], lo[1] - ro[1]);
  const roll = (Math.atan2(lo[1] - ro[1], lo[0] - ro[0]) * 180) / Math.PI;
  const nose = pts[C.align.landmarks.subnasale];
  const yaw = Math.abs((nose[0] - (ro[0] + lo[0]) / 2) / iod);
  const q = C.quality;
  if (iod < q.minInterocularPx) throw new FaceRefusal('TOO_FAR', 'Move closer to the camera.');
  if (yaw > q.maxYawRatio) throw new FaceRefusal('TURN_TO_CAMERA', 'Look straight at the camera.');
  if (Math.abs(roll) > q.maxRollDeg) throw new FaceRefusal('TILTED', 'Hold your head level.');
  return Math.max(0, Math.min(1, Math.min(iod / (2 * q.minInterocularPx), 1 - yaw / q.maxYawRatio / 2)));
}

// --- age ---------------------------------------------------------------------

// Bin edges in years: 0-2, 3-9, 10-19, …, 70+. The top bin has no upper edge.
const AGE_EDGES = C.age.bins.map((b) => b.split(/[-+]/).filter(Boolean).map(Number));

/**
 * Age from the same crops: the calibrated bin probabilities averaged over crops, the most likely
 * bin, an expected age (bin midpoints) and the 80% range (10th to 90th percentile of the bins).
 * Perceived age, like FairFace's labels; the lab measured ~5 years of error, even across groups.
 */
function readAge(logits, N, K) {
  const [a0, a1] = C.age.slice;
  const nb = a1 - a0;
  const probs = new Array(nb).fill(0);
  for (let n = 0; n < N; n++) {
    const z = Array.from(logits.slice(n * K + a0, n * K + a1), (v) => v / C.age.temperature);
    const m = Math.max(...z);
    const e = z.map((v) => Math.exp(v - m));
    const sum = e.reduce((x, y) => x + y, 0);
    e.forEach((v, i) => { probs[i] += v / sum / N; });
  }
  const best = probs.indexOf(Math.max(...probs));
  const expected = probs.reduce((acc, p, i) => acc + p * C.age.midpoints[i], 0);
  let cdf = 0; let lo = 0; let hi = nb - 1; let loSet = false;
  for (let i = 0; i < nb; i++) {
    cdf += probs[i];
    if (!loSet && cdf >= 0.1) { lo = i; loSet = true; }
    if (cdf >= 0.9) { hi = i; break; }
  }
  return {
    probs, bin: C.age.bins[best], binProb: probs[best], expected: Math.round(expected),
    range: [AGE_EDGES[lo][0], AGE_EDGES[hi][1] ?? null], // null = "or more"
    maeYears: C.age.maeYears,
  };
}

// --- inference ---------------------------------------------------------------

/**
 * Run one frame through the pipeline. The frame is a live video or a still photo.
 * It is copied to a canvas that is cleared before returning; nothing outlives the
 * call except the returned numbers.
 * @param {HTMLVideoElement|HTMLImageElement|HTMLCanvasElement} source
 * @returns {Promise<FaceWitness>}
 */
/**
 * Where the faces are in this frame, in source pixels, for a page that needs to offer a
 * choice. Returns boxes only: no landmarks leave this module and nothing is kept.
 * @returns {Promise<{x: number, y: number, w: number, h: number}[]>}
 */
export async function detectFaces(source) {
  const { landmarker } = await initFacePipeline();
  const W = source.videoWidth || source.naturalWidth || source.width;
  const H = source.videoHeight || source.naturalHeight || source.height;
  if (!(W > 0 && H > 0)) return [];
  const frame = document.createElement('canvas');
  frame.width = W; frame.height = H;
  frame.getContext('2d').drawImage(source, 0, 0, W, H);
  let faces = [];
  try {
    faces = landmarker.detect(frame).faceLandmarks || [];
  } catch (err) {
    frame.width = frame.height = 0;
    if (looksLikeGraphicsFailure(err)) throw new Error(UNSUPPORTED_REASONS.NO_WEBGL);
    throw err;
  }
  const boxes = faces.map((pts) => {
    const xs = pts.map((p) => p.x * W);
    const ys = pts.map((p) => p.y * H);
    const x = Math.min(...xs); const y = Math.min(...ys);
    return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
  });
  frame.width = frame.height = 0; // drop the copy of the picture straight away
  return boxes;
}

/**
 * @param {HTMLVideoElement|HTMLImageElement|HTMLCanvasElement} source
 * @param {{faceIndex?: number}} [opts] which face, when the page has offered a choice
 */
export async function inferFaceWitness(source, opts = {}) {
  const { ort, session, backend, landmarker } = await initFacePipeline();
  const W = source.videoWidth || source.naturalWidth || source.width;
  const H = source.videoHeight || source.naturalHeight || source.height;
  if (!(W > 0 && H > 0)) throw new FaceRefusal('NO_FACE', 'No face found. Face the camera, in good light.');
  const frame = document.createElement('canvas');
  frame.width = W; frame.height = H;
  const fctx = frame.getContext('2d', { willReadFrequently: false });
  fctx.drawImage(source, 0, 0, W, H);

  const chip = document.createElement('canvas');
  const S = C.input.size;
  chip.width = S; chip.height = S;
  const cctx = chip.getContext('2d', { willReadFrequently: true });
  try {
    const faces = landmarker.detect(frame).faceLandmarks;
    if (faces.length === 0) throw new FaceRefusal('NO_FACE', 'No face found. Face the camera, in good light.');
    // The page offers a choice for a still photo; a live frame still takes one face only,
    // because there is no way to be sure whose the others are.
    const pick = Number.isInteger(opts.faceIndex) ? opts.faceIndex : 0;
    if (faces.length > 1 && !Number.isInteger(opts.faceIndex)) {
      throw new FaceRefusal('MULTIPLE_FACES', 'One face at a time: only yours.');
    }
    if (!faces[pick]) throw new FaceRefusal('NO_FACE', 'No face found. Face the camera, in good light.');
    const pts = faces[pick].map((p) => [p.x * W, p.y * H]);
    const q = quality(pts);

    const M = similarity(IDX.map((i) => pts[i]), TEMPLATE.map(([x, y]) => [x * S, y * S]));
    const N = C.jitter.length;
    const data = new Float32Array(N * 3 * S * S);
    const { mean, std } = C.input;
    cctx.imageSmoothingEnabled = true;
    cctx.imageSmoothingQuality = 'low'; // plain bilinear, like the lab's PIL warp
    C.jitter.forEach((j, n) => {
      const [a, b, tx, ty] = jittered(M, j, S);
      cctx.setTransform(1, 0, 0, 1, 0, 0);
      cctx.fillStyle = '#000';
      cctx.fillRect(0, 0, S, S);
      cctx.setTransform(a, b, -b, a, tx, ty);
      cctx.drawImage(frame, 0, 0);
      const px = cctx.getImageData(0, 0, S, S).data;
      const off = n * 3 * S * S;
      for (let i = 0; i < S * S; i++) {
        data[off + i] = (px[4 * i] / 255 - mean[0]) / std[0];
        data[off + S * S + i] = (px[4 * i + 1] / 255 - mean[1]) / std[1];
        data[off + 2 * S * S + i] = (px[4 * i + 2] / 255 - mean[2]) / std[2];
      }
      px.fill(0);
    });

    const input = new ort.Tensor('float32', data, [N, 3, S, S]);
    const out = await session.run({ [C.input.inputName]: input });
    const logits = out[C.input.outputName].data;
    data.fill(0);
    input.dispose?.();

    const K = logits.length / N;
    const [s0, s1] = C.race7.slice;
    const rows = C.race7.classes.map((c) => C.faceMap.rows[c]);
    const regionIdx = Object.fromEntries(C.faceMap.regions.map((r, i) => [r, i]));
    const perCrop = [];
    for (let n = 0; n < N; n++) {
      const z = Array.from(logits.slice(n * K + s0, n * K + s1), (v) => v / C.temperature);
      const m = Math.max(...z);
      const e = z.map((v) => Math.exp(v - m));
      const sum = e.reduce((x, y) => x + y, 0);
      const p = e.map((v) => v / sum);
      perCrop.push(C.faceMap.regions.map((_, r) => p.reduce((acc, pk, k) => acc + pk * rows[k][r], 0)));
    }
    const intervals = {}; const point = {};
    for (const { id } of REGIONS) {
      const vals = perCrop.map((v) => 100 * v[regionIdx[id]]);
      intervals[id] = [Math.floor(Math.min(...vals)), Math.ceil(Math.max(...vals))];
      point[id] = Math.round(vals.reduce((x, y) => x + y, 0) / N);
    }
    return { intervals, point, intervalKind: 'model-spread', age: readAge(logits, N, K), quality: q, modelVersion: C.modelVersion, backend };
  } finally {
    fctx.clearRect(0, 0, W, H); frame.width = 0; frame.height = 0;
    cctx.setTransform(1, 0, 0, 1, 0, 0); cctx.clearRect(0, 0, S, S); chip.width = 0; chip.height = 0;
  }
}
