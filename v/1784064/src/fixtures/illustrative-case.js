// ILLUSTRATIVE ONLY. Invented numbers that show the shape of a verdict.
// Not a real person, not model output, not a result of any kind.
//
// Witness outputs are intervals [lo, hi] in percentage points per broad
// region. The DNA summary is what a person would type in from their vendor
// report, already mapped to the broad schema (see src/regions.js, generated from the Python schema).

export const ILLUSTRATIVE_CASE = {
  id: 'AR-DEMO-000',
  label: 'Illustrative case',
  surnames: ['[paternal surname]', '[maternal surname]'],
  grandparents: [
    { side: 'P', born: 'Argentina (Buenos Aires)' },
    { side: 'P', born: 'Italy' },
    { side: 'M', born: 'Argentina (Salta)' },
    { side: 'M', born: 'Spain' },
  ],
  dna: {
    vendor: '[vendor]',
    regions: { EUR: 74, MENA: 5, SSA: 3, AMR: 17, SAS: 0, EAS: 1, OCE: 0, UNA: 0 },
  },
  witnesses: [
    {
      id: 'face',
      label: 'Face',
      note: 'Calibrated, so honest, and therefore wide.',
      intervals: { EUR: [38, 96], MENA: [0, 31], AMR: [0, 38], SSA: [0, 14], EAS: [0, 9], SAS: [0, 8], OCE: [0, 4], UNA: [0, 6] },
    },
    {
      id: 'surname',
      label: 'Surname',
      note: 'Follows one line per surname. Misses lines that lost theirs.',
      intervals: { EUR: [82, 99], MENA: [0, 10], AMR: [0, 6], SSA: [0, 3], EAS: [0, 2], SAS: [0, 2], OCE: [0, 1], UNA: [0, 3] },
    },
    {
      id: 'grandparents',
      label: 'Grandparents',
      note: 'Four birthplaces. A province says more than a face.',
      intervals: { EUR: [58, 88], MENA: [0, 9], AMR: [8, 34], SSA: [0, 6], EAS: [0, 3], SAS: [0, 2], OCE: [0, 1], UNA: [0, 3] },
    },
    {
      id: 'combined',
      label: 'Combined',
      note: 'Fusion of the three. Placeholder for the Bayesian model.',
      intervals: { EUR: [63, 86], MENA: [0, 9], AMR: [9, 27], SSA: [0, 5], EAS: [0, 3], SAS: [0, 2], OCE: [0, 1], UNA: [0, 3] },
    },
  ],
};
