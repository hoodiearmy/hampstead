# Makes the font files. First: node outlines.mjs out.json; then: python3 build.py out.json <file.otf|file.ttf>. sources/build.sh does it all.
import json, sys
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.agl import UV2AGL
src, out = sys.argv[1:3]; TT = out.endswith('.ttf')
class Draw:  # one glyph, in the curves of the file that is made
    def __init__(self, w): self.p = TTGlyphPen(None) if TT else T2CharStringPen(w, None); self.q = Cu2QuPen(self.p, 0.6, reverse_direction=False) if TT else self.p
    def __getattr__(self, n): return getattr(self.q, n)
    def done(self): return self.p.glyph() if TT else self.p.getCharString()
d = json.load(open(src)); NAME = d['name']; PS = NAME.replace(' ', '') + '-Regular'; K = 1.4  # a capital is 500 high here and 700 in the font
def area(p):
    q = [(c[-2], c[-1]) for c in p]; return sum(a[0]*b[1]-b[0]*a[1] for a, b in zip(q, q[1:]+q[:1]))
def back(p):  # the same path the other way round
    pts = [(c[-2], c[-1]) for c in p]; r = [list(pts[-1])]
    for i in range(len(p)-1, 0, -1):
        c = p[i]; r.append(['c', c[3], c[4], c[1], c[2], *pts[i-1]] if c[0] == 'c' else list(pts[i-1]))
    return r
def align(g, c):
    # Adjacent quadratic controls imply an on-curve point halfway between them.
    start = 0
    for end in g.endPtsOfContours:
        for i in range(start, end+1):
            j = i-1 if i > start else end
            if (g.flags[i] | g.flags[j]) & 1: continue
            x, y = g.coordinates[i]
            total = y + g.coordinates[j][1]
            if c == 'Q' and total == 2:
                g.coordinates[i] = x, y-1
                g.coordinates[j] = g.coordinates[j][0], g.coordinates[j][1]-1
            elif start and total == 1399:  # the wave and the Greek circumflex
                g.coordinates[i] = x, y+1
        start = end+1

def glyph(s, char=None):
    dx = s['l']; w = round((s['l']+s['w']+s['r'])*K); pen = Draw(w)
    X = lambda x: round((x+dx)*K); Y = lambda y: round((500-y)*K)
    if char in ('∙', '∕', '−', '×', '<', '>'):  # translate the rounded outline intact
        shift = (w - round((s['w']+48)*K)) // 2
        X = lambda x: round((x+24)*K) + shift
    if NAME == 'Hampstead' and char in ('?', '¿'):
        Y = lambda y: {499: 0, 1: 700}.get(y, round((500-y)*K))
    lines = [(p, i == 0 or s.get('apart')) for i, p in enumerate(s['paths'])] + [(p, i == 0) for g in s.get('more', []) + s.get('marks', []) for i, p in enumerate(g)]
    for p, solid in lines:
        if (area(p) > 0) != (solid == TT): p = back(p)   # y runs down in the drawing; TrueType draws the outside clockwise, PostScript the other way
        pen.moveTo((X(p[0][0]), Y(p[0][1])))
        for c in p[1:]:
            if c[0] == 'c': pen.curveTo((X(c[1]), Y(c[2])), (X(c[3]), Y(c[4])), (X(c[5]), Y(c[6])))
            else: pen.lineTo((X(c[0]), Y(c[1])))
        pen.closePath()
    g = pen.done()
    if TT and NAME == 'Hampstead': align(g, char)
    return w, g
order, cmap, cs, adv = ['.notdef', 'space'], {32: 'space', 160: 'space'}, {}, {}
p = Draw(500)
box = lambda k: [(50+k, k), (50+k, 700-k), (450-k, 700-k), (450-k, k)]
for q in (box(0) if TT else box(0)[::-1], box(60)[::-1] if TT else box(60)): p.moveTo(q[0]); [p.lineTo(c) for c in q[1:]]; p.closePath()
cs['.notdef'] = p.done(); adv['.notdef'] = 500
adv['space'] = round(d['space']*K); cs['space'] = Draw(adv['space']).done()
overlaps = set()
for c, s in d['signs'].items():
    s['apart'] = c in ':!?'
    n = UV2AGL.get(ord(c), 'uni%04X' % ord(c)); w, g = glyph(s, c); order.append(n); cmap[ord(c)] = n; cs[n] = g; adv[n] = w
    if s.get('overlap'): overlaps.add(n)
    if c.isalpha() and len(c.lower()) == 1 and c != 'İ': cmap.setdefault(ord(c.lower()), n)   # there were only capitals
for c, to in d.get('same', {}).items():
    cmap[ord(c)] = cmap[ord(to)]
    if c.isalpha() and len(c.lower()) == 1: cmap.setdefault(ord(c.lower()), cmap[ord(to)])
cmap.setdefault(0x131, cmap[ord('I')])
names = {c: UV2AGL.get(ord(c), 'uni%04X' % ord(c)) for c in d['signs']}; subs = []
for i, o in enumerate(d['sets'], 1):
    for c, s in o.items(): n = f'{c}.ss0{i}'; w, g = glyph(s); order.append(n); cs[n] = g; adv[n] = w; names[n] = n; subs.append(f'feature ss0{i} {{ ' + (f'featureNames {{ name "{d["setnames"][i-1]}"; }}; ' if d.get('setnames') else '') + f'sub {c} by {n}; }} ss0{i};')
if d.get('apart', NAME == 'Hampstead'): cmap |= {0x2028: 'space', 0x2029: 'space'}   # line and paragraph separators show nothing
fb = FontBuilder(1000, isTTF=TT); fb.setupGlyphOrder(order); fb.setupCharacterMap(cmap); fb.font['head'].fontRevision = 1.0
if TT: fb.setupGlyf(cs)
else: fb.setupCFF(PS, {'FullName': NAME + ' Regular', 'FamilyName': NAME, 'Weight': 'Regular'}, {n: cs[n] for n in order}, {})
seen = None if TT else fb.font['CFF '].cff.topDictIndex[0].CharStrings
def bounds(n):
    if not TT: return seen[n].calcBounds(None)
    b = BoundsPen(None); cs[n].draw(b, fb.font['glyf']); return b.bounds
b = {n: bounds(n) for n in order}; some = [x for x in b.values() if x]
high, low = max(970, round(max(x[3] for x in some))), max(250, round(-min(x[1] for x in some)))   # one height for every program: nothing is cut off, lines stand alike
fb.setupHorizontalMetrics({n: (adv[n], round((b[n] or (0,))[0])) for n in order}); fb.setupHorizontalHeader(ascent=high, descent=-low)
fb.setupNameTable({'familyName': NAME, 'styleName': 'Regular', 'uniqueFontIdentifier': '1.000;' + PS, 'fullName': NAME + ' Regular', 'psName': PS, 'version': 'Version 1.000', 'copyright': 'Copyright 2026 The Hampstead Project Authors (https://github.com/hoodiearmy/hampstead)', 'designer': 'hoodiearmy', 'description': 'Drawn from photographs of the tiled station names of 1906 and 1907. J, X, the figures, the small letters, Greek, Cyrillic and most signs were worked out from the other letters.', 'vendorURL': 'https://github.com/hoodiearmy/hampstead', 'licenseDescription': 'This Font Software is licensed under the SIL Open Font License, Version 1.1. This license is available with a FAQ at: https://openfontlicense.org', 'licenseInfoURL': 'https://openfontlicense.org'}, mac=False)
if NAME == 'Hampstead':
    from fontTools.otlLib.builder import buildStatTable
    buildStatTable(fb.font, [dict(tag='wght', name='Weight', values=[dict(value=400, name='Regular', flags=2)]),
                             dict(tag='ital', name='Italic', values=[dict(value=0, name='Roman', flags=2)])])
fb.setupOS2(sTypoAscender=high, sTypoDescender=-low, usWinAscent=high, usWinDescent=low, sCapHeight=700, sxHeight=476 if 'a' in d['signs'] else 700, achVendID='NONE', fsType=0, fsSelection=64 | 128 | 256); o = fb.font['OS/2']; o.version = 4; o.recalcUnicodeRanges(fb.font); o.recalcCodePageRanges(fb.font); o.recalcAvgCharWidth(fb.font); print('from', -low, 'to', high); fb.setupPost(underlinePosition=-120, underlineThickness=60)
from fontTools.ttLib import newTable
m = fb.font['meta'] = newTable('meta'); m.data = {'dlng': 'Latn, Cyrl, Grek', 'slng': 'Latn, Cyrl, Grek'}
if TT:   # unhinted: smooth at every size
    for n in order:   # parts that lie over each other are meant to
        if cs[n].numberOfContours > 1 and (NAME != 'Hampstead' or n in overlaps): cs[n].flags[0] |= 0x40
    from fontTools.ttLib.tables.ttProgram import Program
    g = fb.font['gasp'] = newTable('gasp'); g.version = 1; g.gaspRange = {0xFFFF: 0x000F}
    p = fb.font['prep'] = newTable('prep'); p.program = Program(); p.program.fromAssembly(['PUSHW[]', '511', 'SCANCTRL[]', 'PUSHB[]', '4', 'SCANTYPE[]'])
    fb.font['maxp'].maxStackElements = max(2, fb.font['maxp'].maxStackElements)
# accents that attach: each letter says where, each accent which of the four places it wants
import unicodedata
at_ = lambda s, p: f"<anchor {round((p[0]+s['l'])*K)} {round((500-p[1])*K)}>"
tops = {c: s for c, s in d['signs'].items() if s.get('attach')}; marking = ''
if tops:
    lines = [f"markClass {names[c]} {at_(s, (s['attach']['x'], s['attach']['y']))} @{s['attach']['kind']};" for c, s in tops.items()]
    bases = [(n, s) for n, s in [(names[c], s) for c, s in d['signs'].items()] if s.get('anchors')]
    look = [f"lookup to_{k} {{\n" + '\n'.join(f"pos base {n} {at_(s, s['anchors'][k])} mark @{k};" for n, s in bases) + f"\n}} to_{k};" for k in ('top', 'low', 'ogonek', 'horn')]
    stack = [f"lookup on_{k} {{\n" + '\n'.join(f"pos mark {names[c]} {at_(s, (s['attach']['x'], s['attach']['next']))} mark @{k};" for c, s in tops.items() if s['attach']['kind'] == k) + f"\n}} on_{k};" for k in ('top', 'low')]
    marking = '\n'.join(lines) + '\nlookup bare_1 { sub ' + names['į'] + ' by dotlessi ' + names['\u0328'] + '; } bare_1;\nlookup bare_2 { sub ' + names['ị'] + ' by dotlessi ' + names['\u0323'] + '; } bare_2;\nfeature ccmp { sub [i j]\' @top by [dotlessi ' + names['ȷ'] + ']; sub ' + names['į'] + "' lookup bare_1 @top; sub " + names['ị'] + "' lookup bare_2 @top;" + '} ccmp;\nfeature mark {\n' + '\n'.join(look) + '\n} mark;\nfeature mkmk {\n' + '\n'.join(stack) + '\n} mkmk;'
groups = d.get('groups', {}); at = {g: i for i, g in enumerate(groups)}
sets = '\n'.join(f"@k{at[g]} = [{' '.join(names[c] for c in m)}];" for g, m in groups.items())
pairs = '\n'.join(f'pos @k{at[a]} @k{at[b]} {round(k*K)};' for a, b, k in d['kern'])
features = marking + '\n' + '\n'.join(subs) + (f'\n{sets}\nfeature kern {{\nlookupflag IgnoreMarks;\n{pairs}\n}} kern;' if pairs else '')
fb.addOpenTypeFeatures(features)
if not TT: open(out[:-4] + '.fea', 'w').write(features)   # for ufo.py
fb.save(out); print(len(order), 'glyphs ->', out)
