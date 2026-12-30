// Letters with two or three marks: Vietnamese, and the Greek of the old spelling with breathings, three accents and the iota below. Drawn by hand, ours.
// Not yet read by a native reader.
import {SIGNS, oval} from './letters.js';
import {TOP, map, move, flip} from './more.js';
const [GRAVE, ACUTE, HAT, TILDE, MACRON, BREVE, DOTS, HOOK, BELOW, HORN] = ['\u0300', '\u0301', '\u0302', '\u0303', '\u0304', '\u0306', '\u0308', '\u0309', '\u0323', '\u031b'];
const [SMOOTH, ROUGH, BOW, IOTA] = ['\u0313', '\u0314', '\u0342', '\u0345'];
const slim = move(TOP['\u030b'][0][0], 54); // an acute from 30 left to 70 right of 0
const slimGrave = flip(slim, 0);
const one = (m) => TOP[m][0][0];
const hook = [[-14, 0], [-14, -18], ['c', -14, -44, 22, -50, 22, -72], ['c', 22, -84, 14, -90, 4, -90], ['c', -7, -90, -13, -84, -15, -72], [-46, -76], ['c', -42, -104, -20, -118, 8, -118], ['c', 40, -118, 60, -100, 60, -74], ['c', 60, -46, 38, -38, 24, -20], [22, 0]];
export const horn = [[-30, 10], [-30, -36], ['c', 4, -38, 22, -54, 22, -84], [22, -98], [74, -98], [74, -82], ['c', 74, -24, 36, 8, -30, 10]];
const bow = map(one(BREVE), (x, y) => [x, -104 - y]);
export const iota = [[-22, 530], [20, 530], [20, 594], ['c', 20, 606, 26, 612, 38, 612], [46, 612], [46, 644], [16, 644], ['c', -10, 644, -22, 628, -22, 602]];
const comma = (rough) => move(SIGNS[rough ? '‘' : '’'].paths[0], -28, -100, 0.62); // 56 wide, 100 high, over 0

/** One, two or three marks over 0, their foot at 0: a list of solid pieces, and how far they reach to the left and right. */
export function above(marks) {
  const has = (m) => marks.includes(m);
  if (marks.length === 1) {
    const [m] = marks;
    if (m === HOOK) return [hook];
    if (m === SMOOTH || m === ROUGH) return [comma(m === ROUGH)];
    if (m === BOW) return [bow];
    return TOP[m].map((g) => g[0]);
  }
  if (has(DOTS)) {
    const dots = [oval(-92, -40, 35, 35, 0.552), oval(92, -40, 35, 35, 0.552)];
    return has(BOW) ? [...TOP[DOTS].map((g) => g[0]), move(bow, 0, -92, 0.9, 0.7)] : [...dots, has(GRAVE) ? move(slimGrave, 20) : move(slim, -20)];
  }
  if (has(SMOOTH) || has(ROUGH)) {
    const b = comma(has(ROUGH));
    if (has(BOW)) return [move(b, 0, 0, 0.84), move(bow, 0, -96, 0.92, 0.66)];
    return [move(b, -50), has(GRAVE) ? move(slimGrave, 72) : move(slim, 32)];
  }
  if (has(HAT)) {
    const hat = (x) => move(one(HAT), x, 0, 0.9, 0.8);
    if (has(ACUTE)) return [hat(-24), move(slim, 94, -42, 0.9)];
    if (has(GRAVE)) return [hat(24), move(slimGrave, -94, -42, 0.9)];
    if (has(HOOK)) return [hat(-24), move(hook, 108, -38, 0.84)];
    return [hat(0), move(one(TILDE), 0, -96, 0.84, 0.76)];
  }
  const bowl = move(one(BREVE), 0, 0, 0.96, 0.6);
  if (has(TILDE)) return [bowl, move(one(TILDE), 0, -84, 0.84, 0.72)];
  return [bowl, has(HOOK) ? move(hook, -4, -78, 0.72) : move(has(GRAVE) ? slimGrave : slim, has(GRAVE) ? 15 : -15, -78, 0.74)];
}

const MID = {A: 222, E: 172, I: 69, O: 192, Ơ: 192, U: 214, Ư: 214, Y: 226, a: 154, e: 164, i: 61, o: 168, ơ: 168, u: 167, ư: 167, y: 184, α: 180, ε: 132, η: 178, ι: 61, ο: 168, υ: 176, ω: 243, ρ: 198};
const UNDER = {A: 222, E: 178, I: 69, O: 192, Ơ: 192, U: 214, Ư: 214, Y: 226, a: 154, e: 168, i: 61, o: 168, ơ: 168, u: 176, ư: 176, y: 262};
/** The middle of a letter's head and foot for accents, for all alphabets. */
export const MID_ALL = {...MID, C: 236, D: 186, G: 200, H: 216, J: 181, K: 206, L: 76, N: 209, R: 190, S: 166, T: 173, W: 354, Z: 176, И: 216, У: 208, Г: 176, c: 162, э: 134, g: 158, h: 61, ı: 61, j: 134, ȷ: 134, l: 61, n: 178, r: 138, s: 140, w: 267, z: 150, и: 180, г: 128, к: 180, d: 293, b: 61, k: 61, t: 90};
export const UNDER_ALL = {...UNDER, C: 214, G: 200, H: 216, K: 206, L: 170, N: 209, R: 190, S: 168, T: 173, c: 164, h: 167, k: 176, l: 61, n: 167, r: 66, s: 140, t: 150};
export const BESIDE = {d: 293};
const TWIN = {Α: 'A', Ε: 'E', Η: 'H', Ι: 'I', Ο: 'O', Ρ: 'P', Υ: 'Y'}; // Greek capitals with the Latin ones' drawing
// how much nearer a capital comes to the marks before it than an upright stem does
const LEAN = {Α: 86, Ο: 56, Υ: 12, Ω: 56};
const dot = (x) => [oval(x, 578, 41, 41, 0.552)];
const solid = (pieces, x, y) => pieces.map((p) => [move(p, x, y)]);

export const SAME_ACCENTS = {};
export function accents(T) {
  const out = {
    Ơ: {w: 412, paths: T.O.paths, more: [[move(horn, 338, 104)]]},
    Ư: {w: 484, paths: T.U.paths, more: [[move(horn, 410, 34, 1, 0.8)]]},
    ơ: {w: 368, paths: T.o.paths, more: [[move(horn, 294, 206)]]},
    ư: {w: 396, paths: T.u.paths, more: [[move(horn, 322, 218)]]},
  };
  // ---- Vietnamese
  const tones = [GRAVE, ACUTE, HOOK, TILDE, BELOW];
  for (const base of 'AĂÂEÊIOÔƠUƯYaăâeêioôơuưy') for (const tone of tones) {
    const c = (base + tone).normalize('NFC');
    if (T[c]) continue;
    const [b, ...rest] = 'ƠƯơư'.includes(base) ? [base] : base.normalize('NFD');
    const top = [...rest, ...(tone === BELOW ? [] : [tone])];
    const small = b === b.toLowerCase();
    const from = b === 'i' && top.length ? T.ı : (T[b] ?? out[b]);
    const y = small ? 112 : top.length > 1 ? -20 : -46;
    const pieces = top.length ? above(top) : [];
    out[c] = {...from, like: b, marks: [...solid(small ? pieces.map((p) => move(p, 0, 0, 0.92)) : pieces, MID[b], y), ...(tone === BELOW ? [dot(UNDER[b])] : [])]};
  }
  // ---- the old Greek spelling
  const first = {};
  for (let code = 0x1f00; code < 0x2000; code++) {
    const c = String.fromCharCode(code);
    if (!/[\p{L}\p{Sk}]/u.test(c)) continue;
    if (c.normalize('NFC') !== c) {
      SAME_ACCENTS[c] = c.normalize('NFC');
      continue;
    }
    const [b, ...marks] = c.normalize('NFD');
    if (!/\p{L}/u.test(b) || !marks.length) continue;
    const over = marks.filter((m) => m !== IOTA);
    const beneath = marks.includes(IOTA);
    if (b === b.toLowerCase()) {
      const from = b === 'ο' ? T.o : T[b];
      const x = b === 'η' ? 61 : MID[b]; // η has its own tail on the right
      out[c] = {...from, like: b === 'ο' ? 'o' : b, marks: [...(over.length ? solid(above(over).map((p) => move(p, 0, 0, 0.92)), MID[b], 112) : []), ...(beneath ? [[move(iota, x)]] : [])]};
      continue;
    }
    const from = T[TWIN[b] ?? b];
    const beside = over.filter((m) => m !== MACRON && m !== BREVE);
    const pieces = beside.length ? above(beside) : [];
    const xs = pieces.flatMap((p) => p.flatMap((q) => (q[0] === 'c' ? [q[5]] : [q[0]])));
    const [x0, x1] = pieces.length ? [Math.min(...xs), Math.max(...xs)] : [0, 0];
    const dx = pieces.length ? Math.max(0, Math.round(x1 - x0 + 16 - (LEAN[b] ?? 0))) : 0;
    const shifted = (g) => g.map((p) => move(p, dx));
    const y = beside.includes(BOW) && beside.length > 1 ? 140 : 104;
    const more = [...(from.more ?? []).map(shifted), ...solid(pieces, -x0, y)];
    let w = from.w + dx;
    if (beneath) {
      more.push(T.ι.paths.map((p) => move(p, w + 34, 0))); // the iota stands after a capital
      w += 34 + T.ι.w;
    }
    const kin = b + dx + beneath; // spaced alike
    const like = first[kin];
    first[kin] ??= c;
    out[c] = {w, paths: from.paths.map((p) => move(p, dx)), ...(more.length ? {more} : {}), ...(like ? {like} : {})};
    if (over.length && !beside.length) out[c].marks = solid(above(over), {Α: 222, Ι: 69, Υ: 226}[b], -46);
  }
  // the marks alone
  const alone = (marks) => {
    const p = above(marks);
    const xs = p.flatMap((g) => g.map((q) => q.at(-2)));
    const x = -Math.min(...xs);
    return {w: Math.round(Math.max(...xs) + x), paths: [move(p[0], x, 110)], more: solid(p.slice(1), x, 110)};
  };
  for (const [c, m] of [['᾽', [SMOOTH]], ['᾿', [SMOOTH]], ['῾', [ROUGH]], ['῀', [BOW]], ['῁', [DOTS, BOW]], ['῍', [SMOOTH, GRAVE]], ['῎', [SMOOTH, ACUTE]], ['῏', [SMOOTH, BOW]], ['῝', [ROUGH, GRAVE]], ['῞', [ROUGH, ACUTE]], ['῟', [ROUGH, BOW]], ['῭', [DOTS, GRAVE]]]) out[c] = alone(m);
  out['ͺ'] = {w: 68, paths: [move(iota, 22)]};
  return out;
}
