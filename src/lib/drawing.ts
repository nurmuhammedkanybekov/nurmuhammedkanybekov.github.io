// Shared drawing data, the same as in tdJamaat, so both speak one language.

// The ram's horn (kochkor muuz): two horns from one root, a stem and a diamond.
export const HORN_PATHS = [
  'M50 64 C50 42 58 28 71 25 C85 22 92 35 87 45 C82 54 70 53 70 45 C70 39 76 37 79 41',
  'M50 64 C50 42 42 28 29 25 C15 22 8 35 13 45 C18 54 30 53 30 45 C30 39 24 37 21 41',
  'M50 64 L50 80',
  'M50 78 L56 86 L50 94 L44 86 Z',
];

// The crown of the yurt: a ring crossed by its beams.
export const TUNDUK_PATHS = ['M39 15 Q31 50 39 85', 'M50 14 L50 86', 'M61 15 Q69 50 61 85', 'M15 39 Q50 31 85 39', 'M14 50 L86 50', 'M15 61 Q50 69 85 61'];

// A repeatable noise: the same sky on every visit.
export const rand = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

type Star = [number, number, number];
// Үркөр (the Pleiades) and Жетиген (the Plough), as tdJamaat draws them.
export const CONSTELLATIONS: Record<string, { stars: Star[]; lines?: [number, number][]; w: number; h: number }> = {
  urkor: { w: 34, h: 24, stars: [[24, 13, 3], [33, 13, 2], [33, 10, 1], [19, 17, 2], [14, 12, 2], [19, 6, 2], [17, 1, 1], [10, 7, 1], [26, 4, 1]] },
  jetigen: {
    w: 46,
    h: 16,
    stars: [[1, 10, 2], [11, 4, 2], [12, 2.6, 1], [20, 2, 3], [29, 4, 2], [44, 1, 3], [45, 11, 2], [32, 13, 2]],
    lines: [[0, 1], [1, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 4]],
  },
};
