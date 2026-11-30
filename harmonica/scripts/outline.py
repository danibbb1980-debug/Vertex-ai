# Converte textos da marca em contornos SVG (Belleza, condensada) para a logo.
import sys, json
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
f = TTFont(sys.argv[1]); gs = f.getGlyphSet(); cmap = f.getBestCmap()
upm = f['head'].unitsPerEm
def outline(text, sx, track):
    pen = SVGPathPen(gs); x = 0
    for ch in text:
        g = cmap[ord(ch)]
        tp = TransformPen(pen, (sx, 0, 0, -1, x, 0))
        gs[g].draw(tp)
        x += gs[g].width * sx + track
    return pen.getCommands(), x - track
cap = f['OS/2'].sCapHeight
out = {}
for key, text, sx, tr in [("harmonica","HARMÔNICA",0.70,30),("pilates","PILATES",0.80,90)]:
    d, w = outline(text, sx, tr); out[key] = {"d": d, "w": round(w), "cap": cap, "upm": upm}
json.dump(out, open(sys.argv[2],'w'))
print({k:(v['w'],v['cap']) for k,v in out.items()})
