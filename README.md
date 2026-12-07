# Crucible: what a face can and can't tell you about ancestry

Static site. "Ethnicity from a selfie" apps sell country-level percentages from a face. Crucible puts that machine on trial, It reads two things from a live selfie: age, which a face does show, and ancestry, which it mostly doesn't.

This repo is generated from a private research lab and only holds the published site. Plain HTML, CSS and JavaScript: no build step, no third-party requests.

- **Faces, report text and raw genotype files never leave the browser and are never stored.** The face model runs in your browser (ONNX Runtime Web + MediaPipe). A raw file, if you load one, is parsed here too. There's no server, and nothing is sent or kept.
- `models/` and `vendor/` are third-party: FairFace weights exported to ONNX (CC BY 4.0), the MediaPipe Face Landmarker model and runtime (Apache 2.0), and ONNX Runtime Web (MIT).
- All data shown here is illustrative, and the page labels it as such.

Face model credit: FairFace (Kärkkäinen & Joo, WACV 2021), CC BY 4.0.
