// The tile letters made into a typeface: one weight of stroke, one serif, one width of round, and every pair of letters spaced by the light between
// them. For free text. The letters as they stand on each wall are in letters.js; see documentation/DESIGN.md.
import {rare} from './rare.js';
import {more, SAME} from './more.js';
import {small, SAME_SMALL} from './small.js';
import {greek, SAME_GREEK} from './greek.js';
import {accents, SAME_ACCENTS} from './accents.js';
import {marks, SAME_MARKS} from './marks.js';
import {SIGNS, HANDS, points, head, foot, headL, footL, oval, HV, VH} from './letters.js';
const E = [[214, 204], [214, 302], [170, 302], [170, 292], VH(170, 292, 146, 268), [110, 268]]; // the short middle arm of E and F
const arm = (w) => [[w, 0], [w, 102], [w - 44, 102], [w - 44, 90], VH(w - 44, 90, w - 70, 64), [110, 64], [110, 204], ...E];
const sill = (w) => [[110, 436], [w - 70, 436], HV(w - 70, 436, w - 44, 410), [w - 44, 398], [w, 398], [w, 500], ...footL(0, 28)];
const O = [oval(192, 250, 192, 250), oval(192, 250, 104, 186)];
const TERM = [['c', 240, 26, 245, 32, 254, 32], ['c', 264, 32, 271, 26, 276, 16]]; // the round notch before a serif at the end of a curve
// the ends of curves in the figures, as on S and C: a notch and an upright serif. TL is at the top left (arrives from the foot of the serif), BL at the bottom left
const TL = [[12, 140], [8, 16], [50, 16], ['c', 55, 26, 62, 32, 71, 32], ['c', 79, 32, 84, 26, 92, 16]];
const BL = [['c', 128, 500, 104, 494, 84, 482], ['c', 76, 474, 70, 468, 62, 468], ['c', 53, 468, 47, 474, 42, 484], [2, 484], [6, 354], [50, 354]];
const SIX = [[[272, 16], [314, 16], [310, 136], [268, 136], ['c', 254, 88, 230, 64, 192, 64], ['c', 134, 64, 96, 122, 90, 212], ['c', 114, 188, 148, 176, 186, 176], ['c', 282, 176, 344, 236, 344, 334], ['c', 344, 436, 278, 500, 176, 500], ['c', 62, 500, 0, 408, 0, 262], ['c', 0, 98, 72, 0, 186, 0], ['c', 206, 0, 222, 5, 234, 16], ['c', 242, 26, 246, 32, 254, 32], ['c', 262, 32, 268, 26, 272, 16]], [[174, 238], ['c', 118, 238, 88, 274, 88, 336], ['c', 88, 400, 120, 438, 174, 438], ['c', 228, 438, 256, 400, 256, 338], ['c', 256, 274, 228, 238, 174, 238]]];
const round = (w, path) => path.map((p) => (p[0] === 'c' ? ['c', ...p.slice(1).map((v, i) => (i % 2 ? 500 : w) - v)] : [w - p[0], 500 - p[1]]));
export const TYPE = {
  ...Object.fromEntries(Object.entries(SIGNS).map(([c, {w, paths}]) => [c, {w, paths}])),
  2: {w: 336, paths: [[...TL, ['c', 110, 5, 132, 0, 160, 0], ['c', 262, 0, 322, 52, 322, 140], ['c', 322, 204, 292, 250, 236, 304], [104, 434], [266, 434], HV(266, 434, 292, 408), [292, 398], [336, 398], [336, 500], [4, 500], [4, 438], [168, 268], ['c', 214, 220, 234, 188, 234, 144], ['c', 234, 92, 206, 64, 162, 64], ['c', 108, 64, 70, 90, 56, 140]]]},
  3: {w: 326, paths: [[...TL, ['c', 110, 5, 130, 0, 156, 0], ['c', 250, 0, 306, 46, 306, 126], ['c', 306, 180, 282, 216, 238, 236], ['c', 296, 256, 326, 300, 326, 358], ['c', 326, 448, 262, 500, 156, 500], ...BL, ['c', 64, 408, 102, 436, 154, 436], ['c', 210, 436, 238, 408, 238, 354], ['c', 238, 300, 210, 270, 150, 270], [112, 270], [112, 206], [146, 206], ['c', 196, 206, 218, 180, 218, 134], ['c', 218, 90, 196, 64, 152, 64], ['c', 106, 64, 68, 90, 56, 140]]]},
  4: {w: 384, paths: [[[212, 0], [298, 0], [298, 314], [314, 314], HV(314, 314, 340, 288), [340, 276], [384, 276], [384, 378], [298, 378], ...foot(188, 326, 216, 298), [216, 378], [0, 378], [0, 322]], [[216, 122], [216, 314], [90, 314]]]},
  5: {w: 326, paths: [[[48, 0], [306, 0], [306, 114], [262, 114], [262, 92], VH(262, 92, 236, 66), [112, 66], [106, 194], ['c', 128, 183, 152, 178, 178, 178], ['c', 270, 178, 326, 238, 326, 332], ['c', 326, 440, 264, 500, 158, 500], ...BL, ['c', 64, 408, 104, 436, 154, 436], ['c', 210, 436, 238, 398, 238, 336], ['c', 238, 274, 212, 240, 164, 240], ['c', 134, 240, 112, 250, 96, 270], [34, 270]]]},
  6: {w: 344, paths: SIX},
  7: {w: 330, paths: [[[0, 0], [330, 0], [330, 56], ['c', 262, 170, 208, 310, 198, 440], ...foot(80, 226, 108, 198).slice(1), ['c', 118, 312, 168, 178, 238, 66], [70, 66], HV(70, 66, 44, 92), [44, 114], [0, 114]]]},
  9: {w: 344, paths: SIX.map((p) => round(344, p))},
  '£': {w: 342, paths: [[[288, 16], [330, 16], [326, 136], [284, 136], ['c', 270, 88, 246, 62, 214, 62], ['c', 182, 62, 166, 88, 166, 140], [166, 226], [262, 226], [262, 284], [166, 284], [166, 346], ['c', 166, 388, 154, 418, 128, 438], [270, 438], HV(270, 438, 297, 410), [297, 396], [342, 396], [342, 500], [0, 500], [0, 444], ['c', 58, 434, 84, 404, 84, 346], [84, 284], [28, 284], [28, 226], [84, 226], [84, 140], ['c', 84, 50, 132, 0, 206, 0], ['c', 226, 0, 238, 5, 250, 16], ['c', 258, 26, 262, 32, 270, 32], ['c', 278, 32, 284, 26, 288, 16]]]},
  '?': {w: 300, paths: [[...TL, ['c', 108, 5, 126, 0, 148, 0], ['c', 242, 0, 300, 48, 300, 130], ['c', 300, 196, 268, 226, 228, 254], ['c', 200, 274, 190, 290, 190, 322], [190, 350], [106, 350], [106, 312], ['c', 106, 262, 130, 238, 164, 212], ['c', 196, 188, 212, 170, 212, 134], ['c', 212, 90, 190, 64, 148, 64], ['c', 102, 64, 68, 90, 56, 140]], oval(148, 450, 49, 49)]},
  A: {w: 444, paths: [[[168, 0], [276, 0], [405, 440], ...foot(296, 444, 324, 405).slice(1), [291, 326], [153, 326], [120, 440], ...foot(0, 148, 39, 120).slice(1)], [[222, 88], [274, 264], [170, 264]]]},
  B: {w: 362, paths: [[...headL(0, 28), [214, 0], ['c', 294, 0, 338, 44, 338, 122], ['c', 338, 176, 318, 214, 282, 234], ['c', 336, 254, 362, 296, 362, 360], ['c', 362, 450, 312, 500, 226, 500], ...footL(0, 28)], [[110, 64], [196, 64], ['c', 234, 64, 254, 88, 254, 133], ['c', 254, 178, 234, 203, 196, 203], [110, 203]], [[110, 265], [206, 265], ['c', 252, 265, 276, 294, 276, 350], ['c', 276, 407, 252, 436, 206, 436], [110, 436]]]},
  // after Caledonian Road: a small point on its back
  C: {w: 378, paths: [[[330, 16], [376, 16], [371, 144], [325, 144], ['c', 308, 92, 274, 64, 224, 64], ['c', 152, 64, 114, 138, 114, 250], ['c', 114, 362, 154, 436, 228, 436], ['c', 280, 436, 313, 404, 324, 346], [378, 346], ['c', 354, 446, 304, 500, 224, 500], ['c', 122, 500, 44, 420, 28, 296], ['c', 23, 277, 14, 262, 0, 251], ['c', 14, 240, 23, 225, 28, 206], ['c', 44, 82, 120, 0, 218, 0], ['c', 246, 0, 268, 5, 286, 16], ['c', 294, 26, 299, 32, 308, 32], ['c', 318, 32, 325, 26, 330, 16]]]},
  D: {w: 386, paths: [[...headL(0, 28), [198, 0], ['c', 318, 0, 386, 92, 386, 250], ['c', 386, 408, 318, 500, 198, 500], ...footL(0, 28)], [[110, 64], [186, 64], ['c', 260, 64, 298, 130, 298, 250], ['c', 298, 370, 260, 436, 186, 436], [110, 436]]]},
  E: {w: 338, paths: [[...headL(0, 28), ...arm(338), ...sill(338)]]},
  F: {w: 330, paths: [[...headL(0, 28), ...arm(330), ...foot(0, 138, 28, 110)]]},
  G: {w: 366, paths: [[[282, 16], [328, 16], [324, 144], [278, 144], ['c', 262, 92, 234, 64, 192, 64], ['c', 126, 64, 88, 136, 88, 250], ['c', 88, 364, 128, 436, 196, 436], ['c', 232, 436, 262, 424, 282, 400], [282, 330], VH(282, 330, 254, 304), [238, 304], [238, 272], [366, 272], [366, 500], [312, 500], [306, 466], ['c', 276, 489, 238, 500, 196, 500], ['c', 74, 500, 0, 402, 0, 250], ['c', 0, 98, 74, 0, 188, 0], ['c', 208, 0, 224, 5, 238, 16], ['c', 246, 26, 251, 32, 260, 32], ['c', 270, 32, 277, 26, 282, 16]]]},
  H: {w: 432, paths: [[...head(0, 138, 28, 110), [110, 204], [322, 204], ...head(294, 432, 322, 404), ...foot(294, 432, 322, 404), [322, 268], [110, 268], ...foot(0, 138, 28, 110)]]},
  I: {w: 138, paths: [[...head(0, 138, 28, 110), ...foot(0, 138, 28, 110)]]},
  J: {w: 250, paths: [[...head(112, 250, 140, 222), [222, 366], ['c', 222, 452, 180, 500, 104, 500], ['c', 50, 500, 14, 470, 0, 412], [62, 386], ['c', 68, 420, 80, 436, 102, 436], ['c', 128, 436, 140, 412, 140, 366]]]},
  K: {w: 416, paths: [[...head(0, 138, 28, 110), [110, 220], [290, 60], ...head(254, 396, 290, 360).slice(1), [240, 167], [384, 440], ...foot(264, 416, 290, 384).slice(1), [182, 219], [110, 283], ...foot(0, 138, 28, 110)]]},
  L: {w: 330, paths: [[...head(0, 138, 28, 110), ...sill(330)]]},
  M: {w: 470, paths: [[...headL(0, 28), [142, 0], [235, 250], [328, 0], [470, 0], [470, 34], HV(470, 34, 442, 60), ...foot(344, 470, 374, 442), [374, 112], [244, 500], [226, 500], [96, 112], ...foot(0, 126, 28, 96)]]},
  N: {w: 418, paths: [[...headL(0, 28), [126, 0], [322, 318], ...head(292, 418, 322, 390), [390, 500], [322, 500], [96, 122], ...foot(0, 126, 28, 96)]]},
  O: {w: 384, paths: O},
  P: {w: 342, paths: [[...headL(0, 28), [208, 0], ['c', 296, 0, 342, 50, 342, 137], ['c', 342, 224, 296, 274, 208, 274], [110, 274], ...foot(0, 138, 28, 110)], [[110, 64], [194, 64], ['c', 236, 64, 256, 90, 256, 137], ['c', 256, 184, 236, 210, 194, 210], [110, 210]]]},
  // O itself; the tail lies on its foot: a loop inside, and a stroke that leaves to the right
  Q: {w: 384, paths: [[[192, 0], ['c', 301, 0, 384, 107, 384, 250], ['c', 384, 324, 366, 389, 334, 434], ['c', 354, 446, 374, 450, 400, 446], [420, 494], ['c', 372, 508, 326, 500, 288, 478], ['c', 260, 492, 228, 500, 192, 500], ['c', 83, 500, 0, 393, 0, 250], ['c', 0, 107, 83, 0, 192, 0]], [[192, 64], ['c', 130, 64, 88, 142, 88, 250], ['c', 88, 346, 121, 418, 172, 433], ['c', 170, 386, 196, 360, 236, 360], ['c', 250, 360, 262, 363, 273, 369], ['c', 287, 336, 296, 296, 296, 250], ['c', 296, 142, 254, 64, 192, 64]], [[214, 432], ['c', 216, 412, 230, 404, 246, 406], ['c', 258, 408, 268, 414, 278, 424], ['c', 260, 436, 238, 440, 214, 432]]]},
  R: {w: 398, paths: [[...headL(0, 28), [226, 0], ['c', 314, 0, 360, 50, 360, 134], ['c', 360, 200, 330, 246, 276, 262], ['c', 326, 300, 350, 356, 354, 440], ...foot(240, 398, 268, 354).slice(1), ['c', 262, 330, 222, 268, 160, 268], [110, 268], ...foot(0, 138, 28, 110)], [[110, 64], [208, 64], ['c', 252, 64, 274, 88, 274, 134], ['c', 274, 180, 252, 204, 208, 204], [110, 204]]]},
  S: {w: 330, paths: [[[272, 16], [314, 16], [310, 140], [266, 140], ['c', 252, 90, 218, 64, 170, 64], ['c', 122, 64, 98, 88, 98, 128], ['c', 98, 172, 136, 188, 198, 210], ['c', 284, 240, 330, 282, 330, 356], ['c', 330, 446, 270, 500, 172, 500], ['c', 138, 500, 108, 494, 84, 482], ['c', 76, 474, 70, 468, 62, 468], ['c', 53, 468, 47, 474, 42, 484], [2, 484], [6, 354], [50, 354], ['c', 66, 408, 108, 436, 168, 436], ['c', 218, 436, 244, 410, 244, 370], ['c', 244, 326, 208, 310, 148, 288], ['c', 60, 256, 12, 216, 12, 144], ['c', 12, 54, 72, 0, 166, 0], ['c', 190, 0, 212, 5, 230, 16], ['c', 238, 26, 243, 32, 251, 32], ['c', 260, 32, 267, 26, 272, 16]]]},
  T: {w: 346, paths: [[[0, 0], [346, 0], [346, 114], [302, 114], [302, 92], VH(302, 92, 276, 66), [214, 66], ...foot(104, 242, 132, 214), [132, 66], [70, 66], HV(70, 66, 44, 92), [44, 114], [0, 114]]]},
  U: {w: 428, paths: [[...head(0, 138, 28, 110), [110, 326], ['c', 110, 400, 144, 436, 214, 436], ['c', 284, 436, 318, 400, 318, 326], ...head(290, 428, 318, 400), [400, 322], ['c', 400, 438, 334, 500, 214, 500], ['c', 94, 500, 28, 438, 28, 322]]]},
  V: {w: 384, paths: [[...head(0, 140, 31, 113), [192, 396], [271, 60], ...head(244, 384, 271, 353).slice(1), [239, 500], [145, 500]]]},
  W: {w: 708, paths: [[...head(0, 136, 30, 110), [206, 372], [318, 0], [390, 0], [502, 372], [598, 60], ...head(572, 708, 598, 678).slice(1), [538, 500], [468, 500], [354, 148], [240, 500], [170, 500]]]},
  X: {w: 420, paths: [[...head(6, 148, 38, 122), [210, 189], [298, 60], ...head(272, 414, 298, 382).slice(1), [252, 250], [382, 440], ...foot(270, 420, 298, 382).slice(1), [210, 311], [122, 440], ...foot(0, 150, 38, 122).slice(1), [168, 250]]]},
  Y: {w: 452, paths: [[...head(0, 142, 34, 120), [226, 212], [332, 60], ...head(310, 452, 332, 418).slice(1), [267, 272], ...foot(157, 295, 185, 267), [185, 272]]]},
  Z: {w: 356, paths: [[[0, 0], [350, 0], [350, 58], [112, 436], [286, 436], HV(286, 436, 312, 410), [312, 398], [356, 398], [356, 500], [2, 500], [2, 442], [240, 64], [70, 64], HV(70, 64, 44, 90), [44, 102], [0, 102]]]},
};
TYPE.C.plain = {w: 334, paths: [[[276, 16], [322, 16], [318, 144], [272, 144], ['c', 258, 92, 230, 64, 188, 64], ['c', 124, 64, 88, 136, 88, 250], ['c', 88, 364, 126, 436, 192, 436], ['c', 240, 436, 270, 402, 282, 344], [334, 344], ['c', 310, 444, 264, 500, 188, 500], ['c', 72, 500, 0, 400, 0, 250], ['c', 0, 100, 72, 0, 182, 0], ['c', 202, 0, 218, 5, 232, 16], ...TERM]]};
Object.assign(TYPE, more(TYPE), small());
Object.assign(TYPE, greek(TYPE));
Object.assign(TYPE, accents(TYPE));
Object.assign(TYPE, marks(TYPE));
TYPE['µ'] = {w: 340, paths: TYPE.u.paths, more: [[[[24, 372], [98, 372], [98, 652], [24, 652]]]]};
/** Characters that share a drawing. */
export const ALIKE = {...SAME, ...SAME_SMALL, ...SAME_GREEK, ...SAME_ACCENTS, ...SAME_MARKS};
/** ss01: the G cut off plainly at the top; ss02: the C without the point on its back; ss03: the G with a tall upper serif. */
export const SETS = [{G: {w: 360, paths: [[[338, 98], [276, 134], ['c', 258, 88, 230, 64, 192, 64], ['c', 126, 64, 88, 136, 88, 250], ['c', 88, 364, 128, 436, 196, 436], ['c', 230, 436, 258, 424, 276, 400], [276, 320], VH(276, 320, 246, 294), [246, 272], [360, 272], [360, 500], [306, 500], [300, 466], ['c', 272, 489, 236, 500, 196, 500], ['c', 74, 500, 0, 402, 0, 250], ['c', 0, 98, 74, 0, 196, 0], ['c', 260, 0, 310, 36, 338, 98]]]}}, {C: TYPE.C.plain}, {G: HANDS.gillespie.G}];

// ---- the light between two letters
const ROWS = Array.from({length: 50}, (_, i) => 5 + i * 10);
const DEEP = 96; // light further in than this doesn't count: it belongs to the letter
const LIGHT = 138; // what lies between two letters, on the average of all rows
const NEAR = 66; // no two letters come closer
/** Beside a small letter only the rows of the small letters count, and they stand closer. */
const BODY = ROWS.map((y, j) => (y > 155 ? j : -1)).filter((j) => j >= 0);
const LIGHT_SMALL = 92;
const NEAR_SMALL = 42;
const isSmall = (c) => /^\p{Ll}/u.test(c);
// A round capital beside a slanted one: by their light alone they would lean into each other, as the O and V of DOVER did.
const ROUND = [/[OQDƠЮЭΘФ]/u, /[OQCGƠЄΘФ]/u]; // on the right side, on the left side
const SLANT = /[AVWXYУЖΛΔ]/u;
const known = new Map();
/** How far a letter's ink lies from its left and right side, row by row. */
function sides(s) {
  if (known.has(s)) return known.get(s);
  const l = ROWS.map(() => Infinity);
  const r = ROWS.map(() => Infinity);
  for (const path of [...s.paths, ...(s.more ?? []).map((g) => g[0])]) {
    const p = points(path, 12);
    p.forEach(([x0, y0], i) => {
      const [x1, y1] = p[(i + 1) % p.length];
      ROWS.forEach((y, j) => {
        if (y0 > y === y1 > y) return;
        const x = x0 + ((x1 - x0) * (y - y0)) / (y1 - y0);
        l[j] = Math.min(l[j], x);
        r[j] = Math.min(r[j], s.w - x);
      });
    });
  }
  known.set(s, {l, r});
  return known.get(s);
}
/** Signs that don't join into words: they keep a set space. */
export const loose = (c) => c.length === 1 && !/[\p{Lu}\p{Ll}\p{Lt}\p{Lo}\p{N}&£€$¥¢₹]/u.test(c);
/** The clear space between two letters, from the side of one to the side of the next. */
export function between(a, b, sa = TYPE[a], sb = TYPE[b]) {
  if (loose(a) || loose(b)) return /[\u2190-\u2199]/.test(a + b) ? 80 : 48;
  const [r, l] = [sides(sa).r, sides(sb).l];
  const some = isSmall(a) || isSmall(b);
  const [x, y] = [sa.like ?? a, sb.like ?? b];
  const apart = !some && ((ROUND[0].test(x) && SLANT.test(y)) || (SLANT.test(x) && ROUND[1].test(y)));
  const theta = !some && (x === 'Θ' || y === 'Θ') ? 16 : 0; // its bar makes it look closer to its neighbors
  const rows = some ? BODY : ROWS.map((_, j) => j);
  let sum = 0;
  let near = Infinity;
  let over = Infinity;
  for (const j of rows) sum += Math.min(DEEP, r[j]) + Math.min(DEEP, l[j]);
  ROWS.forEach((_, j) => {
    for (let k = Math.max(0, j - 3); k <= Math.min(ROWS.length - 1, j + 3); k++) near = Math.min(near, r[j] + l[k]);
    // nor does an overhanging arm reach far over a small letter
    if (some || apart) for (let k = Math.max(0, j - 13); k <= Math.min(ROWS.length - 1, j + 13); k++) over = Math.min(over, r[j] + l[k]);
  });
  return Math.round(Math.max((some ? LIGHT_SMALL : LIGHT) - sum / rows.length, (some ? NEAR_SMALL : NEAR) - near, some ? 22 - over : apart ? 72 - over : -Infinity) + theta);
}
Object.assign(TYPE, rare(TYPE, between));
export const SPACE = 180;
/** Where every letter of a line stands, as in letters.js. `sets`: which of SETS to take, for instance [0]. */
export function line(text, size, {gap = 0, space = SPACE, wide = 1, sets = []} = {}) {
  const k = size / 500;
  const pick = (c) => sets.map((i) => SETS[i][c]).find(Boolean) ?? TYPE[c] ?? TYPE[ALIKE[c]];
  const all = [];
  let x = 0;
  let last = '';
  let long = 0;
  for (const c of text) {
    if (c === ' ') {
      x += last && last !== ' ' ? space : 0;
      last = ' ';
      continue;
    }
    const s = pick(c);
    if (!s) throw new Error(`no letter ${c}`);
    if (last && last !== ' ') x += between(last, c, pick(last), s) + gap;
    const at = (p) => points(p).map(([a, b]) => [(x + a) * k * wide, (500 - b) * k]);
    const [out, ...rest] = s.paths.map(at);
    if (':!?'.includes(c)) for (const p of [out, ...rest]) all.push({c, out: p, holes: [], x: x * k * wide, w: s.w * k * wide});
    else all.push({c, out, holes: rest, x: x * k * wide, w: s.w * k * wide});
    for (const [o, ...h] of [...(s.more ?? []), ...(s.marks ?? [])].map((g) => g.map(at))) all.push({c, out: o, holes: h, x: x * k * wide, w: s.w * k * wide});
    x += s.w;
    long = x;
    last = c;
  }
  return {all, long: long * k * wide};
}
