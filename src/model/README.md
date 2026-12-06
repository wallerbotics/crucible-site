# Face pipeline integration point

`face-pipeline.js` is a stub. The shell imports only `FACE_PIPELINE_STATUS` from it; nothing touches the camera, downloads weights or runs inference.

## What will plug in here

1. **Capture.** `getUserMedia` live video only. No file input, no drag-and-drop, no paste: live selfie only, never photos of other people. Ask for the camera only after the user starts step 1.
2. **Detect and align.** MediaPipe face detection (Tasks for Web, WASM), loaded from our own origin. Refuse when there is no face, more than one face, or low quality.
3. **Classify.** FairFace ResNet34 exported to ONNX (`scripts/` in the lab) and run with ONNX Runtime Web (WebGPU, with WASM as fallback). The preprocessing must match `crucible/face/fairface.py`: aligned chip, 224x224 bilinear, ImageNet mean/std, CHW. Logits `[0:7]` are race7. Ignore gender and age.
4. **Calibrate.** Apply the calibration fitted in the lab (for example temperature scaling per group), then turn the result into intervals.
5. **Map to regions.** FairFace's 7 classes are annotators' *perceived* categories, not ancestry. Mapping them to the broad schema in `../regions.js` (generated from `crucible/regions/schema.py`; v0 naive map in `crucible/regions/witnesses.py`). `Latino_Hispanic` has no ancestry meaning at all, so the mapping has to be learned from the cases, not hand-written.
6. **Return** a `FaceWitness` (see the JSDoc in `face-pipeline.js`): intervals per broad region, quality and model version. Never country-level labels, never point percentages.

## Hard rules (from CLAUDE.md)

- Frames, crops, tensors and embeddings stay in memory and are dropped after use. No network calls carry them. Nothing goes to storage (no localStorage, IndexedDB or cache).
- Never output a specific Indigenous people. "Indigenous American" is the finest level.
- Do not load the model at all when `faceModuleAllowed()` in `../geo.js` is false (EU, or jurisdiction unknown). Real enforcement belongs at the edge.
- Weights (`*.onnx`) are gitignored. Serve them from a static path at deploy time and pin them with a hash (see `WEIGHTS_SHA256` in `crucible/face/fairface.py` for the PyTorch source).

## Before setting `available: true`

- The ONNX output matches PyTorch on the lab's test set (Stage 0 item 1).
- ECE and reliability diagrams are published per group, with emphasis on mixed and Latin American faces.
- The region schema here is generated from the Python one, not edited by hand.
