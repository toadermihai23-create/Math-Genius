// Figuri de geometrie pentru Subiectul III (problemele 4–6), construite pas cu pas.
//
// P    – punctele, în coordonate reale: [x, y] în plan sau [x, y, z] în spațiu
//        (y = adâncimea, z = înălțimea; proiecția oblică se face în GeoFig).
//        Numele care încep cu „_” nu primesc etichetă.
// lab  – poziția etichetei, dacă cea automată nu e bună: n, s, e, w, ne, nw, se, sw
// base – figura din enunț
// obl  – opțional [k, unghi°] pentru proiecția oblică (implicit [0.5, 38])
// steps.{a,b}[k] – ce se adaugă la pasul k al barem-ului (evidențiat când pasul e activ)
//
// Forme: ['s', A, B, …] linie   ['d', A, B, …] linie punctată (ascunsă / ajutătoare)
//        ['f', A, B, C, …] suprafață   ['c', O, r] cerc   ['ra', A, V, B] unghi drept în V
//        ['ang', A, V, B] unghi în V   ['lbl', A, B, '6'] lungimea lui AB   ['dot', A]
//        ['txt', A, 'text'] text lângă punctul A

const s3 = Math.sqrt(3);
const r27 = Math.sqrt(27);

export const GEO_FIGS = {
  // ─────────── Model 2027 ───────────
  'm27-III4': {
    P: { A: [0, 0], B: [9, 0], C: [9, 6], D: [0, 6], M: [4.5, 6], N: [9, 3], P: [0, 3], G: [3, 4], O: [4.5, 3], Q: [9, 4] },
    lab: { G: 'n', O: 's', Q: 'e', N: 'e' },
    base: [['s', 'A', 'B', 'C', 'D', 'A'], ['s', 'A', 'M'], ['s', 'C', 'P'], ['dot', 'N'], ['dot', 'G'], ['lbl', 'A', 'B', '9'], ['lbl', 'A', 'D', '6', 0.25]],
    steps: {
      a: [
        [['f', 'A', 'D', 'C'], ['s', 'A', 'M'], ['s', 'C', 'P']],
        [['d', 'A', 'C'], ['s', 'B', 'D'], ['dot', 'O']],
      ],
      b: [
        [['d', 'G', 'Q'], ['ra', 'G', 'Q', 'B'], ['f', 'B', 'G', 'Q']],
        [['lbl', 'G', 'Q', '6'], ['lbl', 'B', 'Q', '4', 0.3]],
        [['s', 'G', 'N'], ['f', 'G', 'Q', 'N']],
      ],
    },
  },
  'm27-III5': {
    P: { A: [0, 0], B: [15, 0], D: [3, 3 * s3], C: [7, 3 * s3], M: [12, 0], N: [3, 0] },
    lab: { N: 's', M: 's' },
    base: [['s', 'A', 'B', 'C', 'D', 'A'], ['s', 'D', 'M'], ['ra', 'A', 'D', 'M'], ['lbl', 'A', 'D', '6'], ['lbl', 'D', 'C', '4']],
    steps: {
      a: [
        [['f', 'A', 'D', 'M'], ['lbl', 'A', 'M', '12']],
        [['ang', 'D', 'A', 'M'], ['txt', 'A', '60°']],
      ],
      b: [
        [['d', 'D', 'N'], ['ra', 'D', 'N', 'B'], ['f', 'A', 'N', 'D']],
        [['f', 'A', 'B', 'C', 'D']],
        [['s', 'M', 'B'], ['lbl', 'M', 'B', '3']],
      ],
    },
  },
  'm27-III6': {
    obl: [0.55, 50], // unghi de privire: N (pe VD) să nu cadă pe AC
    P: {
      A: [-6, 0, 0], C: [6, 0, 0], D: [0, -6 * s3, 0], B: [0, 6 * s3, 0], O: [0, 0, 0], V: [0, 0, 6],
      M: [-4, 0, 2], N: [0, -4 * s3, 2], P: [0, 0, 2],
    },
    lab: { O: 'se', P: 'e', N: 'e', M: 'w' },
    base: [
      ['s', 'V', 'A'], ['s', 'V', 'D'], ['s', 'V', 'C'], ['d', 'V', 'B'],
      ['s', 'A', 'D', 'C'], ['d', 'A', 'B', 'C'], ['d', 'A', 'C'], ['d', 'B', 'D'], ['d', 'V', 'O'],
      ['dot', 'M'], ['dot', 'N'], ['dot', 'P'],
    ],
    steps: {
      a: [
        [['f', 'A', 'D', 'C']],
        [['d', 'D', 'O'], ['ra', 'D', 'O', 'C'], ['lbl', 'D', 'O', '6√3']],
      ],
      b: [
        [['s', 'M', 'N'], ['f', 'V', 'O', 'D']],
        [['d', 'M', 'P'], ['d', 'N', 'P'], ['f', 'M', 'N', 'P']],
        [['d', 'P', 'O'], ['lbl', 'P', 'O', '2']],
      ],
    },
  },

  // ─────────── Simulare 2026 ───────────
  's26-III4': {
    P: { O: [0, 0], A: [-r27, 0], B: [r27, 0], C: [0, r27], D: [0, -r27], N: [3, 0], M: [4.5, r27 / 2] },
    lab: { O: 'sw', N: 'se', M: 'ne' },
    base: [['c', 'O', r27], ['s', 'A', 'B'], ['s', 'C', 'D'], ['s', 'D', 'M'], ['ra', 'B', 'O', 'C'], ['lbl', 'D', 'N', '6'], ['lbl', 'N', 'M', '3']],
    steps: {
      a: [
        [['f', 'B', 'O', 'D'], ['ra', 'B', 'O', 'D']],
        [['s', 'B', 'M'], ['ang', 'B', 'M', 'D']],
      ],
      b: [
        [['s', 'M', 'C'], ['ra', 'D', 'M', 'C'], ['f', 'D', 'O', 'N'], ['f', 'D', 'M', 'C']],
        [['txt', 'O', 'r² = 27']],
        [['f', 'A', 'D', 'B', 'C']],
      ],
    },
  },
  's26-III5': {
    P: { A: [0, 0], B: [0, 6], C: [8, 0], Q: [0, 4], P: [8 / 3, 4], M: [4, 3], G: [8 / 3, 2] },
    lab: { G: 's', P: 'ne', M: 'ne' },
    base: [['s', 'A', 'B', 'C', 'A'], ['ra', 'B', 'A', 'C'], ['s', 'Q', 'P'], ['s', 'A', 'M'], ['dot', 'G'], ['lbl', 'B', 'Q', '2']],
    steps: {
      a: [
        [['f', 'A', 'B', 'C'], ['lbl', 'A', 'C', '8'], ['lbl', 'A', 'Q', '4']],
        [['s', 'B', 'C'], ['lbl', 'M', 'C', 'BC = 10']],
      ],
      b: [
        [['s', 'B', 'P'], ['f', 'B', 'Q', 'P']],
        [['s', 'G', 'P'], ['f', 'M', 'G', 'P']],
        [['s', 'B', 'Q', 'G', 'P', 'B'], ['f', 'B', 'Q', 'G', 'P']],
      ],
    },
  },
  's26-III6': {
    P: {
      A: [-6, -2 * s3, 0], B: [6, -2 * s3, 0], C: [0, 4 * s3, 0],
      "A'": [-6, -2 * s3, 3 * s3], "B'": [6, -2 * s3, 3 * s3], "C'": [0, 4 * s3, 3 * s3],
      M: [0, -2 * s3, 0], N: [4.5, -s3 / 2, 0],
    },
    lab: { M: 's', N: 'e' },
    base: [
      ['s', 'A', 'B'], ['s', 'A', "A'"], ['s', 'B', "B'"], ['s', "A'", "B'", "C'", "A'"],
      ['d', 'A', 'C', 'B'], ['d', 'C', "C'"], ['lbl', 'A', 'B', '12', 0.3],
    ],
    steps: {
      a: [[['f', 'A', 'B', 'C']], [['lbl', 'B', 'C', '12'], ['lbl', 'A', 'C', '12']]],
      b: [
        [['dot', 'M'], ['d', 'M', 'N'], ['ra', 'M', 'N', 'C'], ['f', 'B', 'C', "C'", "B'"]],
        [['d', 'N', "C'"], ['f', 'M', 'B', 'N']],
        [['d', 'M', "C'"], ['f', 'M', 'N', "C'"], ['ang', 'M', "C'", 'N']],
      ],
    },
  },

  // ─────────── Evaluare Națională 2026 ───────────
  'e26-III4': {
    P: {
      O: [0, 0], A: [-3 * s3, -3], B: [3 * s3, -3], M: [0, -3], C: [2, Math.sqrt(32)], D: [2, -Math.sqrt(32)],
      _X: [2, -3], E: [-3 * s3, 3],
    },
    lab: { M: 's', O: 'n', E: 'w' },
    base: [['c', 'O', 6], ['s', 'A', 'B'], ['s', 'C', 'D'], ['ra', 'B', '_X', 'C'], ['dot', 'M'], ['dot', 'O']],
    steps: {
      a: [
        [['s', 'O', 'M'], ['ra', 'O', 'M', 'B'], ['s', 'O', 'A'], ['f', 'O', 'M', 'A']],
        [['lbl', 'A', 'M', '3√3'], ['lbl', 'O', 'A', '6']],
      ],
      b: [
        [['s', 'B', 'E'], ['s', 'A', 'E'], ['ra', 'B', 'A', 'E']],
        [['s', 'A', 'C'], ['s', 'D', 'E'], ['f', 'A', 'E', 'C', 'D']],
        [['s', 'B', 'D'], ['ra', 'B', 'D', 'E'], ['f', 'B', 'D', 'E']],
      ],
    },
  },
  'e26-III5': {
    P: {
      A: [0, 0], B: [10, 0], D: [4, 4 * s3], C: [14, 4 * s3], M: [12, 2 * s3], N: [9, 4 * s3], T: [5, 0],
      Q: [9.6, 1.6 * s3], P: [24, 4 * s3],
    },
    lab: { Q: 's', M: 'e', T: 's', N: 'n' },
    base: [['s', 'A', 'B', 'C', 'D', 'A'], ['s', 'B', 'N'], ['s', 'A', 'M'], ['dot', 'T'], ['dot', 'Q'], ['lbl', 'A', 'B', '10', 0.25], ['lbl', 'A', 'D', '8']],
    steps: {
      a: [[['s', 'T', 'N'], ['f', 'A', 'T', 'N', 'D']], [['lbl', 'T', 'N', '8']]],
      b: [
        [['d', 'M', 'P'], ['d', 'C', 'P'], ['f', 'A', 'B', 'M'], ['f', 'P', 'C', 'M']],
        [['f', 'Q', 'A', 'B'], ['f', 'Q', 'P', 'N'], ['lbl', 'N', 'P', '15']],
        [['s', 'A', 'Q'], ['s', 'Q', 'M']],
      ],
    },
  },
  'e26-III6': {
    P: {
      A: [0, 0, 0], B: [4, 0, 0], C: [4, 4, 0], D: [0, 4, 0],
      "A'": [0, 0, 4 * Math.SQRT2], "B'": [4, 0, 4 * Math.SQRT2], "C'": [4, 4, 4 * Math.SQRT2], "D'": [0, 4, 4 * Math.SQRT2],
      O: [2, 2, 0], P: [3.2, 3.2, 2.4 * Math.SQRT2],
    },
    lab: { O: 's', P: 'e' },
    base: [
      ['s', 'A', 'B', 'C'], ['d', 'A', 'D', 'C'], ['s', 'A', "A'"], ['s', 'B', "B'"], ['s', 'C', "C'"], ['d', 'D', "D'"],
      ['s', "A'", "B'", "C'", "D'", "A'"], ['lbl', 'A', 'B', '4'],
    ],
    steps: {
      a: [[['f', 'A', 'B', "B'", "A'"], ['f', 'B', 'C', "C'", "B'"]], [['lbl', 'A', "A'", '4√2']]],
      b: [
        [['d', 'A', 'C'], ['d', 'B', 'D'], ['dot', 'O'], ['s', "C'", 'B'], ['d', "C'", 'D'], ['d', "C'", 'O'], ['d', "A'", 'O'], ['d', "A'", 'P'], ['ra', "A'", 'P', 'O'], ['f', "C'", 'B', 'D']],
        [['f', 'O', 'C', "C'"], ['ra', 'O', 'C', "C'"]],
        [['f', "A'", 'O', "C'"], ['s', "A'", "C'"]],
      ],
    },
  },
};
