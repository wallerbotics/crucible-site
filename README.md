# Crucible: what a face can and can't tell you about ancestry

Static site. "Ethnicity from a selfie" apps sell country-level percentages from a face. Crucible puts that machine on trial, with Argentina, a heavily admixed population, as the case study.

This repo is generated from a private research lab and only holds the published site. Plain HTML, CSS and JavaScript: no build step, no third-party requests.

- **Faces never leave the browser and are never stored.** The face model runs in your browser (ONNX Runtime Web + MediaPipe). There's no server, and no frame or result is sent or kept.
- **Not offered in the EU.** The EU AI Act (art. 5(1)(g)) forbids inferring race or ethnic origin from biometric data, free use included. GitHub Pages can't geolocate visitors, so this site uses a *best-effort* gate: browsers in European time zones don't get the face module. That's an interim measure, not geoblocking; a real launch will move to a host that geoblocks at the edge.
- `models/` and `vendor/` are third-party: FairFace weights exported to ONNX (CC BY 4.0), the MediaPipe Face Landmarker model and runtime (Apache 2.0), and ONNX Runtime Web (MIT).
- All data shown here is illustrative, and the page labels it as such.

Face model credit: FairFace (Kärkkäinen & Joo, WACV 2021), CC BY 4.0.
