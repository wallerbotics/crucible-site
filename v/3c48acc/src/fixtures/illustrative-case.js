// ILLUSTRATIVE ONLY. Invented numbers that show the shape of a verdict.
// Not a real person, not model output, not a result of any kind.
//
// Witness outputs are intervals [lo, hi] in percentage points per broad
// region. The DNA summary is what a person would type in from their vendor
// report, already mapped to the broad schema (see src/regions.js, generated from the Python schema).

export const ILLUSTRATIVE_CASE = {
  id: 'DEMO-000',
  label: 'Illustrative case',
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
      id: 'average',
      label: 'Population average',
      note: 'Knows nothing about you: just the average of an admixed population, with its spread. The face has to beat this.',
      intervals: { EUR: [45, 85], MENA: [0, 6], AMR: [12, 50], SSA: [1, 9], EAS: [0, 2], SAS: [0, 2], OCE: [0, 1], UNA: [0, 3] },
    },
  ],
};
