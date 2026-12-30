# python3 documentation/specimen.py > specimen.svg: the words in the readme's picture, set in the finished font. Needs HarfBuzz's hb-shape.
import json, subprocess
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen

file = Path(__file__).resolve().parent.parent/'fonts/ttf/Hampstead-Regular.ttf'
glyphs = TTFont(file).getGlyphSet(); W, H = 1600, 1030; out = []


def line(text, y, size, color='#1d2a57', x=90, features=''):
    k = size/1000
    for a in json.loads(subprocess.check_output(['hb-shape', '-O', 'json', '--features=' + features, str(file), text])):
        assert a['g'] != '.notdef', text
        pen = SVGPathPen(glyphs); glyphs[a['g']].draw(pen)
        if pen.getCommands(): out.append(f'<path fill="{color}" transform="translate({x + a["dx"]*k:.2f} {y}) scale({k:g} {-k:g})" d="{pen.getCommands()}"/>')
        x += a['ax']*k
    assert x < W - 60, (text, x)


line('HAMPSTEAD', 250, 236, '#7c1d1a')
line('Last train to the Heath · 11:47', 390, 88)
line('ABCDEFGHIJKLMNOPQRSTUVWXYZ', 540, 70)
line('abcdefghijklmnopqrstuvwxyz', 630, 70)
line('0123456789 & £ € ? ! ← → ↑ ↓', 720, 70)
line('Žluťoučký kůň · Smørrebrød · Tiếng Việt', 850, 62)
line('Το τρένο φεύγει στις οκτώ · Поезд уходит в восемь', 940, 50)
print(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><rect width="100%" height="100%" fill="#f3ead2"/>' + ''.join(out) + '</svg>')
