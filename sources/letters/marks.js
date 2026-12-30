// Signs beyond the rest: the accents by themselves, the accents that attach to any letter, the
// dotted circle, four Greek signs, and thirteen pairs of Cyrillic letters for Kazakh, Kyrgyz, Tajik, Tatar and others. Drawn by hand, ours.
// Not yet read by a native reader.
import {foot, footL, oval, HV, VH, points} from './letters.js';
import {TOP, LOW, box, map, move, flip, turn} from './more.js';
import {hd} from './small.js';
import {above, horn, iota, BESIDE, MID_ALL, UNDER_ALL} from './accents.js';

const xs = (pieces) => pieces.flatMap((g) => g.flatMap((p) => points(p, 12).map((q) => q[0])));
const ys = (pieces) => pieces.flatMap((g) => g.flatMap((p) => points(p, 12).map((q) => q[1])));

/** A foot with the tail of Ц in place of its right half: the foot furthest to the right that stands on the line. */
const tail = (path, small) => {
  const at = path.reduce((best, p, i) => (p.length === 2 && p[1] === 500 && path[i - 1]?.[0] === 'c' && (best < 0 || p[0] > path[best][0]) ? i : best), -1);
  const r = path[at - 1][1]; // where the stroke's right side meets the foot
  const [out, low, thick] = small ? [50, 576, 44] : [58, 588, 48];
  return [...path.slice(0, at - 1), [r + out, 440], [r + out, low], [r + out - thick, low], [r + out - thick, 526], VH(r + out - thick, 526, r + out - thick - 26, 500), ...path.slice(at + 1)];
};
const tailed = (s, small) => {
  const paths = [tail(s.paths[0], small), ...s.paths.slice(1)];
  return {w: Math.max(s.w, Math.round(Math.max(...xs([[paths[0]]])))), paths};
};

export function marks(T) {
  // ---- accents by themselves, where ´ and ¨ stand
  const alone = (groups, y = 104) => {
    const x = -Math.min(...xs(groups));
    const [first, ...rest] = groups.map((g) => g.map((p) => move(p, x, y)));
    return {w: Math.round(Math.max(...xs(groups)) + x), paths: first, ...(rest.length ? {more: rest} : {})};
  };
  const tick = [[-30, 0], [0, -120], [66, -120], [14, 0]];
  // the schwa: a turned e whose arm ends in the serif of 2 and a; its bar lies a little lower, clear of that serif
  const schwa = {
    w: 380,
    paths: [
      [[186, 500], ['c', 74, 500, 0, 408, 0, 264], [0, 234], [288, 234], ['c', 282, 122, 242, 64, 172, 64], ['c', 114, 64, 74, 88, 58, 134], [14, 134], [10, 16], [52, 16], ['c', 57, 26, 64, 32, 73, 32], ['c', 81, 32, 86, 26, 94, 16], ['c', 114, 5, 140, 0, 172, 0], ['c', 304, 0, 380, 96, 380, 250], ['c', 380, 402, 304, 500, 186, 500]],
      [[186, 436], ['c', 240, 436, 276, 386, 286, 298], [94, 298], ['c', 102, 386, 134, 436, 186, 436]],
    ],
  };
  const small = {
    w: 318,
    paths: [
      [[156, 504], ['c', 58, 504, 0, 440, 0, 344], [0, 318], [236, 318], ['c', 232, 250, 204, 214, 152, 214], ['c', 106, 214, 74, 230, 61, 262], [20, 262], [16, 172], [54, 172], ['c', 58, 182, 64, 187, 72, 187], ['c', 80, 187, 86, 182, 94, 175], ['c', 112, 162, 134, 156, 160, 156], ['c', 258, 156, 318, 224, 318, 330], ['c', 318, 434, 254, 504, 156, 504]],
      [[156, 446], ['c', 200, 446, 226, 420, 233, 372], [80, 372], ['c', 85, 420, 112, 446, 156, 446]],
    ],
  };
  // Ϗ and ϗ: the leg runs on below the line and turns to the left
  const swing = (path, small) => {
    const at = path.findIndex((p) => p.length === 2 && p[1] === 500);
    const [r, l] = [path[at - 1][1], path[at + 3][5]];
    const k = small ? 0.86 : 1;
    return [...path.slice(0, at - 1), ['c', r + 26 * k, 490, r + 18 * k, 590, r - 84 * k, 648], [r - 116 * k, 604], ['c', r - 66 * k, 560, r - 62 * k, 516, l, 440], ...path.slice(at + 4)];
  };
  const barred = (ring, w, h, eye) => ({w, paths: [ring, eye, turn(eye, w, h)]});
  const out = {
    ȷ: {w: T.j.w, paths: T.j.paths},
    'ˆ': alone(TOP['\u0302']), 'ˇ': alone(TOP['\u030c']), '˘': alone(TOP['\u0306']), '˙': alone(TOP['\u0307']), '˚': alone(TOP['\u030a']), '˜': alone(TOP['\u0303']), '˝': alone(TOP['\u030b']),
    '˛': alone(LOW['\u0328'], 0),
    '\u0374': alone([[tick]], 120), '͵': alone([[tick]], 640),
    Ϗ: {w: T.K.w, paths: [swing(T.K.paths[0])]},
    ϗ: {w: T.к.w, paths: [swing(T.к.paths[0], true)]},
    '\u25cc': {w: 340, paths: [oval(170 + 150, 330, 17, 17, 0.552)], more: Array.from({length: 11}, (_, i) => ((i + 1) * Math.PI) / 6).map((a) => [oval(170 + 150 * Math.cos(a), 330 + 150 * Math.sin(a), 17, 17, 0.552)])},

    // ---- Cyrillic beyond the Slavic languages
    Ғ: {...T.Г, like: 'Г', marks: [[box(-32, 226, 212, 278)]]},
    ғ: {...T.г, like: 'г', marks: [[box(-28, 326, 184, 374)]]},
    Җ: tailed(T.Ж), җ: tailed(T.ж, true),
    Қ: tailed(T.K), қ: tailed(T.к, true),
    Ң: tailed(T.H), ң: tailed(T.н, true),
    Ҳ: tailed(T.X), ҳ: tailed(T.x, true),
    Ҷ: tailed(T.Ч), ҷ: tailed(T.ч, true),
    ү: {w: 352, paths: [[...hd(0, 130, 29, 106), [178, 372], [246, 214], ...hd(222, 352, 246, 323).slice(1), [213, 440], ...foot(114, 238, 139, 213, 652), [139, 440]]]},
    Һ: {w: T.Ч.w, paths: [turn(T.Ч.paths[0], T.Ч.w, 500)]},
    Ә: schwa,
    ә: small,
    Ө: barred(T.O.paths[0], 384, 500, [[89, 219], ['c', 94, 126, 136, 64, 192, 64], ['c', 248, 64, 290, 126, 295, 219]]),
    ө: barred(T.o.paths[0], 336, 660, [[82, 303], ['c', 87, 250, 120, 216, 168, 216], ['c', 216, 216, 249, 250, 254, 303]]),
  };
  out.Ұ = {...T.Y, like: 'Y', marks: [[box(112, 336, 340, 388)]]};
  out.ұ = {...out.ү, like: 'ү', marks: [[box(78, 500, 274, 548)]]};
  const macron = (x, y, k) => TOP['\u0304'].map((g) => g.map((p) => move(p, x, y, k)));
  for (const [c, b, x, small] of [['Ӣ', 'И', 216], ['Ӯ', 'У', 208], ['ӣ', 'и', 180, true], ['ӯ', 'y', 184, true]]) out[c] = {...T[b], like: b, marks: small ? macron(x, 112, 0.92) : macron(x, -46, 1)};

  // ---- accents that attach: nothing wide, drawn over the letter before them as far as a font can without anchors
  const HOME = -170;
  for (const m of '\u0300\u0301\u0302\u0303\u0304\u0306\u0307\u0308\u0309\u030a\u030b\u030c\u0313\u0314\u0342\u0344') {
    const groups = m === '\u0344' ? above(['\u0308', '\u0301']).map((p) => [p]) : (TOP[m] ?? above([m]).map((p) => [p]));
    out[m] = attach(groups.map((g) => g.map((p) => move(p, HOME, 112, 0.92))), 'top', HOME, 112);
  }
  for (const m of '\u0326\u0327') out[m] = attach(LOW[m].map((g) => g.map((p) => move(p, HOME))), 'low', HOME, 500);
  out['\u0323'] = attach([[oval(HOME, 578, 41, 41, 0.552)]], 'low', HOME, 500);
  out['\u0331'] = attach([[box(HOME - 88, 558, HOME + 88, 606)]], 'low', HOME, 500); // the line below, for many languages of the Americas
  out['\u0328'] = attach(LOW['\u0328'].map((g) => g.map((p) => move(p, HOME + 100))), 'ogonek', HOME + 100, 500);
  out['\u0345'] = attach([[move(iota, HOME)]], 'low', HOME, 500);
  out['\u031b'] = attach([[move(horn, HOME + 126, 206)]], 'horn', HOME + 126, 206);
  return out;
}
const attach = (groups, kind, x, y) => ({w: 0, paths: groups[0], ...(groups.length > 1 ? {more: groups.slice(1)} : {}), attach: {kind, x, y, next: kind === 'top' ? Math.round(Math.min(...ys(groups))) - 14 : Math.round(Math.max(...ys(groups))) + 10 - 36}});
export const SAME_MARKS = {Ү: 'Y', һ: 'h', Ə: 'Ә', ə: 'ә', '\u0343': '\u0313', '\u0340': '\u0300', '\u0341': '\u0301', '\u02b9': '\u0374'};

/** Where the accents attach to a letter: over it, under it, at its right foot, and at its shoulder. */
export function anchors(c, s, T) {
  if (s.attach) return null;
  if (c !== '\u25cc' && !/^\p{L}/u.test(c)) return null;
  const b = s.like && T[s.like] ? s.like : c;
  const small = /^\p{Ll}/u.test(c) || c === '\u25cc';
  const body = [...s.paths.slice(0, 1).map((p) => [p]), ...(s.more ?? []).map((g) => g.slice(0, 1))];
  const [x0, x1] = [Math.min(...xs(body)), Math.max(...xs(body))];
  const over = (s.marks ?? []).filter((g) => Math.min(...ys([g])) < (small ? 21 : -40) && Math.max(...ys([g])) < (small ? 130 : 0));
  const under = (s.marks ?? []).filter((g) => Math.min(...ys([g])) > 485);
  const tall = small && Math.min(...ys(body)) < 100 && !'ij'.includes(b); // b, d, h, k, l and others
  const deep = Math.max(...ys(body));
  const top = over.length ? Math.round(Math.min(...ys(over))) - 14 : tall ? Math.round(Math.min(...ys(body))) - 46 : small ? 112 : -46;
  const x = MID_ALL[b] ?? Math.round((x0 + x1) / 2);
  const u = UNDER_ALL[b] ?? Math.round((x0 + x1) / 2);
  return {
    top: [BESIDE[c] ?? x, top],
    low: [u, under.length ? Math.round(Math.max(...ys(under))) - 26 : deep > 640 && b !== 'y' ? 652 : 500],
    ogonek: [Math.round(x1 - (small ? 42 : 72)), 500],
    horn: [Math.round(x1 - 40), small ? 206 : 104],
  };
}
