// node outlines.mjs <out.json>: the outlines and the spacing for build.py
import {writeFileSync} from 'fs';
import {points} from './letters/letters.js';
import {TYPE, SETS, SPACE, ALIKE, between, loose} from './letters/type.js';
import {anchors} from './letters/marks.js';
const [, , out] = process.argv;
{
  // a letter's own space is half of what it needs beside H and O; what is left over for a pair is its kern
  const all = Object.keys(TYPE);
  const isSmall = (c) => /^\p{Ll}/u.test(c);
  const own = (s, c) => {
    const [h, o] = isSmall(c) ? ['n', 'o'] : ['H', 'O'];
    const side = (f) => Math.round((f(h) - between(h, h) / 2 + f(o) - between(o, o) / 2) / 2);
    return {...s, l: side((x) => between(x, c, TYPE[x], s)), r: side((x) => between(c, x, s, TYPE[x]))};
  };
  const signs = Object.fromEntries(all.map((c) => [c, TYPE[c].attach ? {...TYPE[c], l: 0, r: 0} : loose(c) ? {...TYPE[c], l: /[\u2190-\u2199]/.test(c) ? 40 : 24, r: /[\u2190-\u2199]/.test(c) ? 40 : 24} : own(TYPE[c], c)]));
  for (const c of '+−×÷=<>±≠≤≥∕∙¬') signs[c].l = signs[c].r = (318 - signs[c].w) / 2;
  for (const c of all) if (anchors(c, TYPE[c], TYPE)) signs[c].anchors = anchors(c, TYPE[c], TYPE);
  // Scan across each solid with its holes. A second layer of ink means an overlap.
  for (const s of Object.values(signs)) {
    if (!s.more && !s.marks) continue;
    const rows = new Map();
    for (const [id, group] of [s.paths, ...(s.more ?? []), ...(s.marks ?? [])].entries()) for (const path of group) {
      const pts = points(path, 32);
      pts.forEach(([a, b], i) => {
        const [c, d] = pts[(i + 1) % pts.length];
        for (let y = Math.ceil(Math.min(b, d)); y < Math.max(b, d); y++) {
          if (!rows.has(y)) rows.set(y, []);
          rows.get(y).push([a + ((y - b) * (c - a)) / (d - b), id]);
        }
      });
    }
    for (const row of rows.values()) {
      const ink = new Set();
      let last = -Infinity;
      for (const [x, id] of row.sort(([a], [b]) => a - b)) {
        if (ink.size > 1 && x > last + 0.001) s.overlap = true;
        if (ink.has(id)) ink.delete(id); else ink.add(id);
        last = x;
      }
      if (s.overlap) break;
    }
  }
  const sets = SETS.map((o) => Object.fromEntries(Object.entries(o).map(([c, s]) => [c, own(s, c)])));
  // letters with marks are kerned like the letters under them
  const list = [...all.filter((c) => !loose(c) && !TYPE[c].like).map((c) => [c, signs[c]]), ...sets.flatMap((o, i) => Object.entries(o).map(([c, s]) => [`${c}.ss0${i + 1}`, s]))];
  const groups = Object.fromEntries(list.map(([c]) => [c, [c, ...all.filter((d) => TYPE[d].like === c)]]));
  const kern = [];
  // two letters that no one language has together need no pair; a drawing that several alphabets share goes with all
  const shared = new Set(Object.values(ALIKE));
  const alphabet = (c) => (shared.has(c) || !/^\p{L}/u.test(c) ? '' : /^\p{Script=Cyrillic}/u.test(c) ? 'c' : /^\p{Script=Greek}/u.test(c) ? 'g' : 'l');
  for (const [a, sa] of list) for (const [b, sb] of list) {
    if (isSmall(a) && !isSmall(b)) continue; // a capital or figure doesn't follow a small letter inside a word
    if (alphabet(a) && alphabet(b) && alphabet(a) !== alphabet(b)) continue;
    const k = between(a, b, sa, sb) - sa.r - sb.l;
    if (Math.abs(k) >= 5) kern.push([a, b, k]);
  }
  writeFileSync(out, JSON.stringify({name: 'Hampstead', space: SPACE, signs, sets, setnames: ['G without its upper serif', 'C without the point on its back', 'G with a tall upper serif'], kern, groups, same: ALIKE}));
}
