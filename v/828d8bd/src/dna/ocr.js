// Read DNA-report screenshots in the browser (Tesseract.js, LSTM engine, English + Spanish).
// Loaded only when the user picks a screenshot. Every file comes from this site (no CDN), the
// language data isn't cached in the browser's storage (cacheMethod 'none'), and each image is
// drawn to a canvas, read, and dropped: nothing is stored or sent.

const base = (p) => new URL(p, document.baseURI).href;

let workerPromise = null;

async function getWorker(onProgress) {
  if (!workerPromise) {
    workerPromise = (async () => {
      const Tesseract = (await import(base('vendor/tesseract/tesseract.esm.min.js'))).default;
      return Tesseract.createWorker(['spa', 'eng'], 1 /* OEM.LSTM_ONLY */, {
        workerPath: base('vendor/tesseract/worker.min.js'),
        corePath: base('vendor/tesseract/'),
        langPath: base('vendor/tesseract/lang'),
        workerBlobURL: false, // a blob: worker would break the page's security policy
        cacheMethod: 'none',
        logger: (m) => onProgress && onProgress(m),
      });
    })().catch((e) => { workerPromise = null; throw e; });
  }
  return workerPromise;
}

/** Draw the image large and high-contrast: grey, inverted if it's a dark-mode screenshot. */
async function prepare(file) {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(3, Math.max(1, 1600 / bmp.width));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  const g = c.getContext('2d', { willReadFrequently: true });
  g.imageSmoothingQuality = 'high';
  g.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  const img = g.getImageData(0, 0, c.width, c.height);
  const px = img.data;
  let sum = 0;
  for (let i = 0; i < px.length; i += 4) {
    const y = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
    px[i] = px[i + 1] = px[i + 2] = y;
    sum += y;
  }
  if (sum / (px.length / 4) < 110) { // dark background: invert so text is dark on light
    for (let i = 0; i < px.length; i += 4) px[i] = px[i + 1] = px[i + 2] = 255 - px[i];
  }
  g.putImageData(img, 0, 0);
  return c;
}

/**
 * OCR one or more screenshots, in order. Returns the recognised text, one line per row.
 * @param {File[]} files
 * @param {(msg: {stage: string, progress: number, index: number, count: number}) => void} [onProgress]
 */
export async function readScreenshots(files, onProgress = () => {}) {
  const worker = await getWorker((m) => {
    if (m.status === 'recognizing text') return;
    onProgress({ stage: 'loading', progress: m.progress || 0, index: 0, count: files.length });
  });
  const texts = [];
  try {
    for (let i = 0; i < files.length; i++) {
      onProgress({ stage: 'reading', progress: 0, index: i, count: files.length });
      const canvas = await prepare(files[i]);
      try {
        const { data } = await worker.recognize(canvas);
        texts.push(data.text);
      } finally {
        const g = canvas.getContext('2d');
        g.clearRect(0, 0, canvas.width, canvas.height);
        canvas.width = 0; canvas.height = 0;
      }
    }
  } finally {
    await worker.terminate(); // free the memory; reloaded if needed again
    workerPromise = null;
  }
  return texts.join('\n').replace(/[ \t]+\n/g, '\n').trim();
}
