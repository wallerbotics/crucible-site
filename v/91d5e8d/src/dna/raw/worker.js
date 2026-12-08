// Parses a genotype file off the main thread. The file bytes arrive by transfer,
// so the page drops them when it posts. This worker makes no network requests.

import { bytesToText, parseGenotypeText, fileShape, readTraits } from './parse.js';
import { estimate } from './admixture.js';
import { nearest } from './cohorts.js';
import { readHaploCalls } from './haplogroups.js';

self.onmessage = async (event) => {
  const { buffer, name, panel, tree, traits, cohorts, seed } = event.data;
  try {
    const text = await bytesToText(buffer, name);
    const parsed = parseGenotypeText(text, panel);
    // counts only, so the page can explain a file it could not read
    const shape = fileShape(text);
    const fit = estimate(panel, parsed.dosage, { seed });
    const haplogroups = tree ? readHaploCalls(text, tree.nodes) : null;
    // the proximity table, on the same dosages: a separate exhibit, never an input to the fit
    const near = cohorts ? nearest(cohorts, parsed.dosage, { seed }) : null;
    // benign traits: a separate short allow-list, never fed to the ancestry estimator
    const traitCalls = traits ? readTraits(text, traits) : null;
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
      traits: traitCalls,
      nearest: near,
    });
  } catch (err) {
    self.postMessage({ ok: false, reason: String(err && err.message || err) });
  }
};
