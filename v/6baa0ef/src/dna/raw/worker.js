// Parses a genotype file off the main thread. The file bytes arrive by transfer,
// so the page drops them when it posts. This worker makes no network requests.

import { bytesToText, parseGenotypeText, fileShape } from './parse.js';
import { estimate } from './admixture.js';
import { readHaploCalls } from './haplogroups.js';

self.onmessage = async (event) => {
  const { buffer, name, panel, tree, seed } = event.data;
  try {
    const text = await bytesToText(buffer, name);
    const parsed = parseGenotypeText(text, panel);
    // counts only, so the page can explain a file it could not read
    const shape = fileShape(text);
    const fit = estimate(panel, parsed.dosage, { seed });
    const haplogroups = tree ? readHaploCalls(text, tree.nodes) : null;
    self.postMessage({
      ok: fit.ok,
      overlap: parsed.overlap,
      strandFlips: parsed.strandFlips,
      mismatches: parsed.mismatches,
      uncalled: parsed.uncalled,
      panelSize: panel.snps.length,
      intervals: fit.intervals || null,
      europeSplit: fit.europeSplit,
      shape,
      suppressed: fit.suppressed || [],
      reason: fit.reason || '',
      haplogroups,
    });
  } catch (err) {
    self.postMessage({ ok: false, reason: String(err && err.message || err) });
  }
};
