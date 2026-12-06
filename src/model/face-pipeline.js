// Face pipeline: STUB. Integration point for the client-side face model.
// See ./README.md for the contract and the checklist before enabling it.
//
// Nothing here touches the camera, downloads weights or runs inference.

export const FACE_PIPELINE_STATUS = Object.freeze({
  available: false,
  reason: 'Model under validation (Stage 0: accuracy and calibration per group).',
});

/**
 * Output contract (what the UI expects once this is real).
 * @typedef {Object} FaceWitness
 * @property {Record<string, [number, number]>} intervals
 *   Calibrated interval per broad region id (src/regions.js), percentage points.
 *   Never point estimates, never country-level labels.
 * @property {number} quality      0..1 face detection / alignment quality; low -> refuse.
 * @property {string} modelVersion e.g. 'fairface-res34@sha256:37f2e74c'
 */

/**
 * Load ONNX Runtime Web + MediaPipe face detector + the exported model.
 * @returns {Promise<never>}
 */
export async function initFacePipeline() {
  throw new Error('Face pipeline not available yet: ' + FACE_PIPELINE_STATUS.reason);
}

/**
 * Run one live frame through detect -> align -> classify -> calibrate -> map to regions.
 * The frame and every intermediate tensor stay in memory and are discarded after use.
 * @param {HTMLVideoElement | VideoFrame} _frame
 * @returns {Promise<FaceWitness>}
 */
export async function inferFaceWitness(_frame) {
  throw new Error('Face pipeline not available yet.');
}
