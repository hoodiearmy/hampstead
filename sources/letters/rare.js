// Further letters for the old spellings and more languages.
import {head, foot, oval, HV} from './letters.js';
import {TOP, box, move, flip, back} from './more.js';
import {hd} from './small.js';
import {MID_ALL} from './accents.js';

export function rare(T, between) {
  // The head of Z and the lower bowl and notched serif of 3.
  const three = T[3].paths[0];
  const ezh = [[0, 0], [308, 0], [308, 56], [180, 206], ['c', 274, 210, 326, 266, 326, 358], ...three.slice(9, 19), [78, 270], [78, 216], [206, 64], ...T.Z.paths[0].slice(-4)];
  const pair = (a, b) => {
    const x = T[a].w + between(a, b);
    return {w: x + T[b].w, paths: T[a].paths, more: [...(T[a].more ?? []), ...[T[b].paths, ...(T[b].more ?? [])].map((g) => g.map((p) => move(p, x)))]};
  };
  // Yat has the bowl of the soft sign. The small letter rises above the bar.
  const yat = (b, x, top, y, h, r) => ({
    w: x + b.w, paths: [[...move(top, x), [x + r, y], [x + 222, y], [x + 222, y + h], [x + r, y + h],
      ...move(b.paths[0].slice(6), x), [x + top[0][0], y + h], [0, y + h], [0, y], [x + top[0][0], y]], move(b.paths[1], x)],
  });
  // Big yus: three feet under a triangular counter.
  const yus = (x, y, t, h, stem, edge, serif) => {
    const side = [[x - t, y], [edge, h], ...back(foot(0, 2 * serif + stem, serif, serif + stem)),
      [serif + stem, h + t], [x - stem / 2, h + t], ...back(foot(x - stem / 2 - serif, x + stem / 2 + serif, x - stem / 2, x + stem / 2))];
    return {w: 2 * x, paths: [[...side, ...flip(back(side.slice(0, -6)), 2 * x)], [[x, y + t], [x + 94, h], [x - 94, h]]]};
  };
  const out = {
    '₹': {w: 352, paths: [[[0, 0], [352, 0], [352, 56], [256, 56], ['c', 272, 72, 282, 90, 286, 112], [352, 112], [352, 166], [286, 166], ['c', 276, 236, 226, 274, 146, 278], [296, 440], ...foot(214, 352, 238, 296).slice(1), [44, 278], [44, 218], [118, 218], ['c', 168, 218, 194, 200, 200, 166], [0, 166], [0, 112], [200, 112], ['c', 194, 76, 168, 56, 118, 56], [70, 56], HV(70, 56, 44, 88), [0, 88]]]},
    ſ: {w: 252, paths: [[...T.f.paths[0].slice(0, 8), ...foot(24, 162, 52, 126), ...T.f.paths[0].slice(-3)]]},
    Ʒ: {w: 326, paths: [ezh]}, ʒ: {w: 300, paths: [move(ezh, 0, 160, 300 / 326, 0.984)]},
    Ǥ: {...T.G, like: 'G', marks: [[box(240, 348, 394, 392)]]},
    ǥ: {...T.g, like: 'g', marks: [[box(204, 512, 354, 552)]]},
    Ŀ: {...T.L, like: 'L', marks: [[oval(242, 250, 42, 42, 0.552)]]},
    ŀ: {w: 236, paths: T.l.paths, more: [[oval(194, 330, 42, 42, 0.552)]]},
    Ĳ: pair('I', 'J'), ĳ: pair('i', 'j'),
    Ѣ: yat(T.Ь, 72, head(0, 138, 28, 110), 96, 54, 110),
    ѣ: yat(T.ь, 58, hd(0, 122, 24, 98, -20), 160, 52, 98),
    Ѫ: yus(242, 0, 64, 234, 82, 28, 28), ѫ: yus(212, 160, 54, 310, 74, 24, 24),
    '−': T['–'],
    '∕': T['/'], '∙': T['·'],
    '≠': {...T['='], more: [...T['='].more, [[[28, 450], [184, 80], [242, 80], [86, 450]]]]},
  };
  for (const [c, b] of [['≤', '<'], ['≥', '>']]) out[c] = {w: 260, paths: [move(T[b].paths[0], 0, -54)], more: [[box(0, 400, 260, 460)]]};
  for (const c of 'ǍǎǓǔǦǧȞȟǨǩǮǯǾǿ') {
    const [b, m] = c.normalize('NFD');
    const s = T[b] ?? out[b];
    const small = b === b.toLowerCase();
    const y = 'hk'.includes(b) ? -66 : small ? 112 : -46;
    out[c] = {...s, like: b, marks: [...(s.marks ?? []), ...TOP[m].map((g) => g.map((p) => move(p, MID_ALL[b] ?? s.w / 2, y, small ? 0.92 : 1)))]};
  }
  return out;
}
