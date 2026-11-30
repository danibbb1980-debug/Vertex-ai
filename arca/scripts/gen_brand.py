"""Gera os caminhos vetoriais da marca (A serifado Gloock + "Arca" em Allura).
Uso: python3 scripts/gen_brand.py  (requer fonttools e brotli)"""
import json
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

def load(p):
    return TTFont(p)

def text_path(font, text, x, y, size, track=0):
    gs = font.getGlyphSet(); cmap = font.getBestCmap(); upm = font['head'].unitsPerEm
    s = size / upm; pen = SVGPathPen(gs, ntos=lambda v: f"{v:.1f}".rstrip('0').rstrip('.'))
    cx = x; width = 0
    for ch in text:
        name = cmap[ord(ch)]
        tp = TransformPen(pen, (s, 0, 0, -s, cx, y))
        gs[name].draw(tp)
        cx += gs[name].width * s + track
    return pen.getCommands(), cx - x

def bounds(font, ch):
    gs = font.getGlyphSet(); bp = BoundsPen(gs); gs[font.getBestCmap()[ord(ch)]].draw(bp); return bp.bounds

gl = load('node_modules/@fontsource/gloock/files/gloock-latin-400-normal.woff2')
sc = load('node_modules/@fontsource/allura/files/allura-latin-400-normal.woff2')
upm = gl['head'].unitsPerEm
x1, y1, x2, y2 = [v * 1000 / upm for v in bounds(gl, 'A')]
ax = 500 - (x2 - x1) / 2 - x1
a_path, _ = text_path(gl, 'A', ax, 1000, 1000)
SIZE, TRACK = 310, 22
_, w = text_path(sc, 'Arca', 0, 0, SIZE, TRACK)
arca_path, _ = text_path(sc, 'Arca', 500 - (w - TRACK) / 2, 728, SIZE, TRACK)
top = 1000 - y2
out = f'''// Gerado por scripts/gen_brand.py. Não editar à mão.
/** Recorte do "A" + script, em coordenadas próprias. */
export const MARK_VIEWBOX = "60 {round(top) - 10} 880 {round(y2) + 20}";
export const A_PATH = {json.dumps(a_path)};
export const ARCA_PATH = {json.dumps(arca_path)};
/** Faixa recortada do "A" onde o script passa, como na logo. */
export const BAND = {{ y: 540, h: 235 }};
'''
open('src/brand/paths.ts', 'w').write(out)
json.dump({'aPath': a_path, 'arcaPath': arca_path}, open('scripts/.mark.json', 'w'))
print('ok', round(top), round(y2), round(w))
