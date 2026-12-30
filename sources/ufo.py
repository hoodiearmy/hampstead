# python3 ufo.py <file.otf> <file.ufo>: the same letters as a UFO, for font editors. The drawings in letters/ stay the source.
# Kerning, accents that attach and the stylistic sets are in features.fea, which build.py writes for this script.
import os, shutil, sys
from fontTools.ttLib import TTFont
from fontTools.ufoLib import UFOWriter
from fontTools.pens.recordingPen import DecomposingRecordingPen

src, out = sys.argv[1:3]
font = TTFont(src); names = {n.nameID: str(n) for n in font['name'].names if n.platformID == 3}
shapes = font.getGlyphSet(); codes = {}
for c, n in font.getBestCmap().items(): codes.setdefault(n, []).append(c)
os2, hhea, post = font['OS/2'], font['hhea'], font['post']
if os.path.isdir(out): shutil.rmtree(out)


class Glyph: pass


class Info: pass


ufo = UFOWriter(out, formatVersion=3)
info = Info()
for k, v in dict(familyName=names[1], styleName=names[2], styleMapFamilyName=names[1], styleMapStyleName='regular', versionMajor=1, versionMinor=0,
                 copyright=names[0], unitsPerEm=1000, ascender=750, descender=-250, capHeight=os2.sCapHeight, xHeight=os2.sxHeight,
                 openTypeNameDesigner=names[9], openTypeNameDescription=names[10], openTypeNameManufacturerURL=names[11],
                 openTypeNameLicense=names[13], openTypeNameLicenseURL=names[14], openTypeOS2VendorID=os2.achVendID, openTypeOS2Type=[],
                 openTypeOS2WeightClass=400, openTypeOS2Selection=[7, 8], openTypeOS2TypoAscender=os2.sTypoAscender,
                 openTypeOS2TypoDescender=os2.sTypoDescender, openTypeOS2TypoLineGap=0, openTypeOS2WinAscent=os2.usWinAscent,
                 openTypeOS2WinDescent=os2.usWinDescent, openTypeHheaAscender=hhea.ascent, openTypeHheaDescender=hhea.descent,
                 openTypeHheaLineGap=0, postscriptFontName=names[6], postscriptUnderlinePosition=post.underlinePosition,
                 postscriptUnderlineThickness=post.underlineThickness).items(): setattr(info, k, v)
ufo.writeInfo(info)
layer = ufo.getGlyphSet()
for name in font.getGlyphOrder():
    pen = DecomposingRecordingPen(shapes); shapes[name].draw(pen)
    g = Glyph(); g.width = shapes[name].width; g.unicodes = sorted(codes.get(name, []))

    def points(p, moves=pen.value):
        contour = []
        for op, a in moves:
            if op == 'moveTo': contour = [(a[0], 'line')]
            elif op == 'lineTo': contour.append((a[0], 'line'))
            elif op == 'curveTo': contour += [(a[0], None), (a[1], None), (a[2], 'curve')]
            elif op == 'closePath':
                if len(contour) > 1 and contour[-1][0] == contour[0][0]:   # the last point lies on the first
                    contour[0] = (contour[0][0], contour.pop()[1])
                p.beginPath()
                for xy, kind in contour: p.addPoint(xy, segmentType=kind)
                p.endPath()
    layer.writeGlyph(name, g, points)
layer.writeContents(); ufo.writeLayerContents(['public.default'])
ufo.writeLib({'public.glyphOrder': font.getGlyphOrder()})
fea = os.path.splitext(src)[0] + '.fea'
if os.path.exists(fea): ufo.writeFeatures(open(fea).read()); os.remove(fea)
ufo.close(); print(len(shapes), 'glyphs ->', out)
