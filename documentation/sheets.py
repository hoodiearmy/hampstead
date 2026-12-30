# python3 documentation/sheets.py <folder>: the sheets in the readme, as SVG, drawn from the finished font.
import sys, unicodedata as U
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen

font = TTFont(Path(__file__).resolve().parent.parent/'fonts/ttf/Hampstead-Regular.ttf'); glyphs = font.getGlyphSet(); cmap = font.getBestCmap()
W, EDGE, INK, RED, PAPER = 1600, 90, '#1d2a57', '#7c1d1a', '#f3ead2'
every = [chr(c) for c in sorted(cmap)]
base = lambda c: U.normalize('NFD', c)[0]
script = lambda name: [c for c in every if U.category(c)[0] == 'L' and U.name(c, '').startswith(name)]
order = lambda cs: sorted(cs, key=lambda c: (base(c), c))


def draw(text, x, y, size, color=INK):
    k = size/1000; s = ''
    for c in text:
        g = glyphs[cmap[ord(c)]]; pen = SVGPathPen(glyphs); g.draw(pen)
        if pen.getCommands(): s += f'<path fill="{color}" transform="translate({x:.1f} {y:.1f}) scale({k:g} {-k:g})" d="{pen.getCommands()}"/>'
        x += g.width*k
    return s, x


def sheet(name, parts):
    out, y = '', 60
    for title, cs, across in parts:
        y += 56; out += draw(title, EDGE, y, 40, RED)[0]; y += 22
        cell = (W - 2*EDGE)/across; size = min(66, cell*0.82); row = size*1.62
        for i, c in enumerate(cs):
            if i % across == 0: y += row
            w = glyphs[cmap[ord(c)]].width*size/1000
            out += draw(c, EDGE + (i % across + 0.5)*cell - w/2, y, size)[0]
        y += 36
    H = round(y + 50)
    (Path(sys.argv[1])/(name + '.svg')).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><rect width="100%" height="100%" fill="{PAPER}"/>{out}</svg>')
    print(name, *(f'{p[0]} {len(p[1])}' for p in parts), sep=', ')


up = lambda cs: [c for c in list(cs) if U.category(c) == 'Lu']; low = lambda cs: [c for c in list(cs) if U.category(c) != 'Lu']
latin, greek, cyr = script('LATIN'), script('GREEK'), script('CYRILLIC')
basic = [c for c in latin if ord(c) < 128]; more = order([c for c in latin if ord(c) >= 128 and c not in 'ªº'])
viet = [c for c in more if 0x1EA0 <= ord(c) <= 0x1EF9 or c in 'ƠơƯư']; europe = [c for c in more if c not in viet]
sheet('sheet-latin', [('Latin', up(basic) + low(basic), 13), ('Accents and further letters', europe, 20)])
sheet('sheet-vietnamese', [('Vietnamese', viet, 20)])
# Greek and Cyrillic: the plain alphabet first, then the letters with accents and the rarer ones
greek = [c for c in greek if U.category(c) in ('Lu', 'Ll', 'Lt') and c not in 'Ϗϗ']; alpha = lambda c: 0x391 <= ord(c) <= 0x3A9 or 0x3B1 <= ord(c) <= 0x3C9
sheet('sheet-greek', [('Greek capitals', up(filter(alpha, greek)), 12), ('Greek small letters', low(filter(alpha, greek)), 13), ('Accents of today', [c for c in greek if ord(c) < 0x1F00 and not alpha(c)], 16),
                      ('The old spelling', [c for c in greek if ord(c) >= 0x1F00], 16)])
main = lambda c: 0x410 <= ord(c) <= 0x44F; first = lambda cs: [c for c in cs if main(c)] + [c for c in cs if not main(c)]
sheet('sheet-cyrillic', [('Cyrillic capitals', first(up(cyr)), 16), ('Cyrillic small letters', first(low(cyr)), 16)])
# without the accents that stand alone, and without signs that look like another one
signs = [c for c in every if U.category(c)[0] in 'NPS' and not (U.category(c) == 'Sk' and ord(c) > 127) and ord(c) not in (0x37E, 0x385, 0x387, 0x2010, 0x2044, 0x2206, 0x2212, 0x2215, 0x2219, 0x25CC)]
arrows = [c for c in signs if 0x2190 <= ord(c) <= 0x21FF]; figures = [c for c in signs if U.category(c)[0] == 'N']
sheet('sheet-signs', [('Figures', figures, 16), ('Signs', [c for c in signs if c not in arrows and c not in figures], 16), ('Arrows', arrows, 12)])
